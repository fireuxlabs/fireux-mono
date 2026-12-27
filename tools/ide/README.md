# FireUX development

Open [fireux-mono.code-workspace](../../fireux-mono.code-workspace) for everyday
development. It shows all Apps. The optional [focused views](../../.vscode/workspaces/)
filter Explorer in the same checkout.
Use Vue Official and the App's generated Nuxt declarations. Maintain shared
[development tasks](../../.vscode/tasks.json) and [debug configurations](../../.vscode/launch.json)
directly. Stop the task or its terminal when finished.

Shared versions live in the [pnpm catalogue](../../pnpm-workspace.yaml).
Declare direct dependencies in the consuming package with `catalog:` or
`workspace:*` and keep peer compatibility ranges explicit. The named
`firebase11` and `admin12` catalogues preserve existing SDK majors.
The root provides TypeScript, Vue typechecking and Node types for Apps.

From the repository root run `pnpm dev:fireux` or `pnpm dev:misebox`.
`pnpm dev:fairtrace` starts native Nuxt on port 3037. Its
[Workspace entrance](../../projects/fairtrace/fairtrace-app/README.md) can create hosted data.
Firebase emulators are prohibited during the current development phase.
For focused checks use the consuming App directory.

## Package checks

Run `pnpm typecheck:layers` after installation. This runs the Applications'
`check:layers` scripts and prepares their native Nuxt projects for VS Code.
The [editor solution](../../packages/tsconfig.json) references the consuming
Applications so shared source opens with the same client, server and shared
types. A layer adds its own nonstandard source directories to Nuxt's generated
projects. No standalone Nuxt installation is needed for a layer.

Run `pnpm typecheck:standalone` for packages with their own TypeScript
projects, including the FairTrace configuration. `pnpm typecheck:packages`
runs both checks. CI runs them independently to preserve failure reporting.
Historical packages can still report imports from retired Core entrypoints.

Declare public import paths in the owning package's `exports`. The Kitchens
legacy route export and type-only Menu import preserve the historical tenant
and template references. Revisit them when those consumers are reconciled.

## Focused Application checks

```sh
pnpm --dir projects/fireux/fireux-app exec nuxt prepare
pnpm --dir projects/fireux/fireux-app exec vue-tsc --noEmit -p .nuxt/tsconfig.app.json
pnpm --dir projects/fireux/fireux-app exec tsc --noEmit -p .nuxt/tsconfig.server.json
pnpm --dir projects/fireux/fireux-app exec nuxt typecheck
pnpm --dir projects/fireux/fireux-app build
```

For Misebox use `projects/misebox/misebox-app`. The two project checks isolate
client and server diagnostics. [CI](../../.github/workflows/ci.yml) uses
one frozen install at the workspace root, including Blank. Run with `CI=1` to
reproduce hosted lifecycle conditions. Each reference build waits for its own
preparation. The layer and standalone checks report independently. A typecheck
failure still fails the job without cancelling other checks. Use a clean
checkout to confirm results when local directories affect Nuxt discovery.

Run `pnpm exec eslint <paths>`
and `git diff --check` for affected source. Verify the actual workflow and
access boundaries separately. The [Core Firestore fixture](fixtures/core-firestore/README.md)
documents isolated local checks.

The former test runner, asset checks and release preflight are retired.
A local build does not establish release readiness. Follow the
[release gates](../../docs/roadmaps/fireux-priorities.md#release-and-verification-gates).

## Native verification ownership

For integration, run the consuming App's full Nuxt typecheck for its generated imports,
Vue components, Nitro handlers, shared types and configuration. Run builds
separately. Platform covers Project, Misebox covers Kitchen, Item and Menu,
and both consume Core and Workspace. Blank exercises Core alone. Holzworm
and Michel consume the Products layer. The Bären native preview has its
own App root and requires a separate check.

Both recursive package commands remain mandatory in CI. They run all selected
packages and return failure if any fail. A package using the root TypeScript
declarations alone cannot certify its entire source. Ignite exports compiled
JavaScript and needs its own build. Review historical module consumers
before changing their build or declaration requirements.

## Misebox emulator regression

This regression is suspended while Firebase emulators are prohibited.

From the root, build the current source and run the [Node test](../../tests/misebox.test.js)
with the Firebase CLI and a supported Java runtime on PATH.

```sh
pnpm --dir projects/misebox/misebox-app build
pnpm test:misebox
```

The [emulator configuration](../../firebase.test.json) uses loopback ports
28191–28196. The test starts its own Nitro process, uses Auth and the named
`misebox` database in `demo-fireux-misebox`, and checks the local Rules
candidate. The CLI discards the synthetic accounts and documents on exit.
The test uses synthetic Google credentials to check conflict handling, UID
continuity and Workspace persistence alongside trusted API operations and direct
Firestore access. Browser reactivity, hosted policy and release approval
remain separate checks.
