/**
 * Builds the Go module release of each app's UI.
 *
 * The daemons embed an app's UI from the Go module at the repo root named after it,
 * such as go.sia.tech/web/hostd, at a version tag such as hostd/v0.70.1. Main keeps only
 * a placeholder in each module's assets folder. For every app whose latest release tag
 * has no Go module tag yet, this exports the app, copies the export into the module's
 * assets, runs the module's Go tests against it, and commits the assets with
 * `git add -f`, since .gitignore keeps them off main. It then tags that commit once per
 * app. The release workflow pushes only the tags, so the commit lives on the tags.
 *
 *   bun run release:go
 */
import { $ } from 'bun'
import { cpSync, readdirSync, rmSync } from 'node:fs'

const apps = ['renterd', 'hostd', 'walletd', 'indexd']

const releases: string[] = []
for (const app of apps) {
  const latest = await $`git describe --tags --match ${`${app}@*`} --abbrev=0`
    .quiet()
    .nothrow()
  if (latest.exitCode !== 0) {
    console.log(`${app}: no release tag yet`)
    continue
  }
  const version = latest.text().trim().split('@')[1]
  const goTag = `${app}/v${version}`
  const existing = await $`git rev-parse -q --verify refs/tags/${goTag}`
    .quiet()
    .nothrow()
  if (existing.exitCode === 0) {
    console.log(`${app}: ${goTag} exists`)
    continue
  }

  console.log(`${app}: exporting ${goTag}`)
  await $`bunx nx run ${app}:build:export`
  for (const entry of readdirSync(`${app}/assets`)) {
    if (entry !== '.gitkeep') {
      rmSync(`${app}/assets/${entry}`, { recursive: true, force: true })
    }
  }
  const exportDir = `dist/apps/${app}-export/.next`
  for (const entry of readdirSync(exportDir)) {
    if (!entry.startsWith('.')) {
      cpSync(`${exportDir}/${entry}`, `${app}/assets/${entry}`, {
        recursive: true,
      })
    }
  }
  await $`go test ./...`.cwd(app)
  await $`git add -f ${app}/assets`
  releases.push(goTag)
}

if (releases.length > 0) {
  console.log(`Releasing: ${releases.join(' ')}`)
  await $`git commit -m ${`chore: export ${releases.join(' ')}`}`
  for (const tag of releases) {
    await $`git tag -a ${tag} -m ${`Go module ${tag}`}`
  }
}
