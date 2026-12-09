# Sia web

An Nx monorepo of the user interfaces for the Sia daemons (`apps/`) and the TypeScript and Go libraries they use (`libs/`, `sdk/`). Each app and TypeScript library has its own `AGENTS.md`.

## Commands

- `bun install` installs dependencies.
- `bunx nx serve <app>` serves an app, and `bunx nx test <project>` and `bunx nx lint <project>` test and lint a project.
- `bunx nx e2e <app>-e2e` runs an app's end-to-end tests against a local Sia cluster, which needs Go installed.

## Tests

A change to what an app does comes with an end-to-end test in its `apps/<app>-e2e` project that fails without the change and passes with it.

## Scripts

Repo scripts are TypeScript run by Bun, in `scripts/`, wired into `package.json` and tested with `bun test`. They shell out with `Bun.$`. Do not add shell scripts. The existing `.sh` files move over when someone next changes them.

## Commits

Conventional commits, scoped to the project they change, such as `feat(indexd): add object blocking`.

## Changesets

Write a changeset file for each distinct change to a released app or package, in `.changeset/` with a short kebab-case name. Do not run `bunx changeset`, which is interactive. Internal refactors, tests, build scripts and CI get none, and so does a fix to something not yet released.

```md
---
'@siafoundation/design-system': patch
'indexd': patch
---

Fixed data tables staying on a later page after a filter or sort change, which could show an empty page.
```

- Each key is the `name` in that project's `package.json`, never its folder: `indexd`, not `apps/indexd`, and `@siafoundation/indexd-types`, not `libs/indexd-types`. A key that matches no package makes `changeset version` fail with "not in the workspace", which stops the release workflow on main.
- The bump is `patch` for a fix, `minor` for a new feature, and `major` only for a breaking change to a library's API.
- The description is one short line.
- Apps (`explorer`, `hostd`, `indexd`, `renterd`, `walletd`) cover user-facing changes only, written as what the user now sees or can do, never as the technical fix. A bug fix says what now works, as in the example above.
- Libraries (`@siafoundation/*`) cover any API or behavior change, in the words a caller needs to act on it.
