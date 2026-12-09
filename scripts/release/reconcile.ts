/**
 * Finishes a release that an earlier run left half done, then fails if anything is
 * still missing.
 *
 * For every workspace package's current version that is out, meaning the package is
 * private or the version is on npm, it makes sure the version has a git tag on origin,
 * on the commit that set the version, and a GitHub release whose notes come from the
 * package's CHANGELOG.md. It then sets the `go-release` output when an app with a Go
 * module has a tagged version whose Go module tag is missing, so the workflow can start
 * the Go module release.
 *
 * changesets publish needs this. When one package fails to publish it stops and skips
 * every later batch, including the private apps, which only get a tag and never touch
 * npm. It also never tags a version that is already on npm, and changesets/action
 * pushes tags before it creates releases, so a failure at any point can leave a version
 * untagged or without a release on every later run. Each check here reads what is on
 * origin, so running it after every publish attempt lets a rerun finish what the last
 * one left. A failure on one package is reported and the rest are still handled.
 *
 * Package fields are read from HEAD, because the publish job replaces the working tree's
 * package.json files with their built copies first.
 *
 *   bun run release:reconcile            finish what is missing, fail on what it can't
 *   DRY_RUN=1 bun run release:reconcile  print what it would do and change nothing
 */
import { $, ShellError } from 'bun'
import { appendFileSync } from 'node:fs'

type WorkspacePackage = {
  name: string
  version: string
  private: boolean
  dir: string
}

/** The lines under `## <version>`, which is what changesets/action uses as a release body. */
export function changelogSection(changelog: string, version: string): string {
  const lines = changelog.split('\n')
  const start = lines.indexOf(`## ${version}`)
  if (start === -1) return ''
  const end = lines.findIndex((line, i) => i > start && line.startsWith('## '))
  return lines
    .slice(start + 1, end === -1 ? undefined : end)
    .join('\n')
    .trim()
}

/** Tag names from `git ls-remote --tags` output, with peeled `^{}` entries folded in. */
export function parseRemoteTags(lsRemote: string): Set<string> {
  const tags = new Set<string>()
  for (const line of lsRemote.split('\n')) {
    const ref = line.split('refs/tags/')[1]
    if (ref) tags.add(ref.replace(/\^\{\}$/, ''))
  }
  return tags
}

async function headPackages(): Promise<WorkspacePackage[]> {
  const dirs = (await $`git ls-tree --name-only HEAD apps/ libs/`.text())
    .split('\n')
    .filter(Boolean)
  const packages: WorkspacePackage[] = []
  for (const dir of dirs) {
    const result = await $`git show HEAD:${dir}/package.json`.quiet().nothrow()
    if (result.exitCode !== 0) continue
    const json = JSON.parse(result.text())
    packages.push({
      name: json.name,
      version: json.version,
      private: Boolean(json.private),
      dir,
    })
  }
  return packages
}

async function succeeds(command: ReturnType<typeof $>): Promise<boolean> {
  return (await command.quiet().nothrow()).exitCode === 0
}

async function isOnNpm(tag: string, version: string): Promise<boolean> {
  // npm view prints nothing and exits 0 for a missing version of an existing package.
  const result = await $`npm view ${tag} version`.quiet().nothrow()
  return result.exitCode === 0 && result.text().trim() === version
}

/** Pushes the tag and creates the GitHub release for one version that is out, where missing. */
async function finishRelease(
  pkg: WorkspacePackage,
  tag: string,
  tagged: boolean,
  dryRun: boolean,
): Promise<void> {
  if (!tagged) {
    const versionLine = '-G"version": '
    const commit = (
      await $`git log -1 --format=%H ${versionLine} HEAD -- ${pkg.dir}/package.json`.text()
    ).trim()
    if (dryRun) {
      console.log(`would tag ${tag} at ${commit.slice(0, 9)}`)
    } else {
      // changesets tags locally before it pushes, so a failed push leaves the tag here.
      if (!(await succeeds($`git rev-parse -q --verify refs/tags/${tag}`))) {
        await $`git tag ${tag} ${commit}`
      }
      await $`git push --quiet origin refs/tags/${tag}`
      console.log(`tagged ${tag}`)
    }
  }

  if (tagged && (await succeeds($`gh release view ${tag}`))) return
  const changelog = await $`git show HEAD:${pkg.dir}/CHANGELOG.md`
    .quiet()
    .nothrow()
  const notes =
    changelog.exitCode === 0
      ? changelogSection(changelog.text(), pkg.version)
      : ''
  if (dryRun) {
    console.log(`would create the GitHub release for ${tag}`)
  } else {
    await $`gh release create ${tag} --verify-tag --title ${tag} --notes ${notes}`.quiet()
    console.log(`released ${tag}`)
  }
}

async function main() {
  const dryRun = Boolean(process.env.DRY_RUN)
  const remoteTags = parseRemoteTags(
    await $`git ls-remote --tags origin`.text(),
  )

  let goRelease = false
  const errors: string[] = []
  for (const pkg of await headPackages()) {
    const tag = `${pkg.name}@${pkg.version}`
    const tagged = remoteTags.has(tag)
    try {
      if (!pkg.private && !tagged && !(await isOnNpm(tag, pkg.version))) {
        errors.push(`${tag} is not on npm`)
        continue
      }
      await finishRelease(pkg, tag, tagged, dryRun)
      // release-go.sh exports an app into the Go module named after it at the repo
      // root and tags it <name>/v<version>.
      if (
        pkg.private &&
        !remoteTags.has(`${pkg.name}/v${pkg.version}`) &&
        (await succeeds($`git cat-file -e HEAD:${pkg.name}/go.mod`))
      ) {
        goRelease = true
      }
    } catch (error) {
      const detail =
        error instanceof ShellError
          ? error.stderr.toString().trim()
          : String(error)
      errors.push(`${tag}: ${detail}`)
    }
  }

  if (goRelease) {
    if (dryRun) console.log('would start the Go module release')
    else if (process.env.GITHUB_OUTPUT) {
      appendFileSync(process.env.GITHUB_OUTPUT, 'go-release=true\n')
    }
  }
  for (const error of errors) console.log(`::error::${error}`)
  if (errors.length > 0) process.exit(1)
}

if (import.meta.main) await main()
