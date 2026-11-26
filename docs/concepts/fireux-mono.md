# FireUX Mono repository map

Updated: 2026-11-15
Ref: af9b9a2e8
Role: map, not canon

## Purpose and navigation

Map the repository's package lanes and the shortest path from an App entrypoint
to its owning package. For the platform stack, start at
[FireUX Canon](fireux.md). The native reset uses the
[Core README](../../packages/core/fireux-core/README.md) and
[development checkpoint](../handoffs/2026-11-26-native-core-checkpoint.md)
for its active source and consumers. The wider workspace includes historical
composition and imports awaiting migration.

- [Repository ownership](lasagne.md)
- [Runtime filesystem](runtime-filesystem.md)
- [Package contracts](runtime-package.md)
- [Workspace commands](../../tools/ide/README.md)
- [App configuration](app-config.md)
- [Documentation roles](documentation.md)

## Workspace lanes

| Lane                | Owner                                                                      |
| ------------------- | -------------------------------------------------------------------------- |
| packages/core       | Shared FireUX and Nuxt foundations.                                        |
| packages/ecosystem  | Real cross-extension product composition and Ecosystem bindings.           |
| packages/extensions | Reusable domains and capabilities.                                         |
| `projects/*/*`      | Concrete Nuxt Apps and the project starter.                                |
| tools               | Local development and operational tools outside reusable runtime packages. |

The Core lane contains `fireux-core`, including its Firebase integration.
The optional public-reference layer, `fireux-docs`, belongs to Extensions.
`fireux-app` and `fireux-ecosystem` also live in Extensions: the first composes
standard Apps, and the second adds shared Main App features. Neither is a Core
dependency. The concrete FireUX deployment is the `fireux-platform-app` workspace
member; its runtime App ID remains `fireux-app`.

A directory is a pnpm workspace member when it has its own package.json and is
included by pnpm-workspace.yaml. That workspace file owns the member globs.
Reusable libraries under `packages/` use `fireux-*` names. Development tools
live under `tools/` and use tool-specific names outside that prefix. Library
inventories cover `packages/`; concrete Apps and development tools belong in
separate inventories. The no-FireUX embed harness is a static project
exception, not a reusable library.

## Dependency direction

Implementation remains with the lowest layer that owns its complete meaning
and authority:

- An App may consume its own Ecosystem package, Extensions or Core directly.
- An Ecosystem may consume Extensions and Core.
- An Extension may consume lower Extensions and Core.
- Core depends on external libraries, not product packages.

For App records, Ecosystem membership and Core boundaries, see the
[FireUX Canon](fireux.md#organisation-and-identity).

An upper layer composes, configures, frames or adapts lower-owned behavior; it
does not copy it for a route. An Ecosystem does not need a placeholder
Workspace when no owned product surface proves one.

## Cold-reading path

1. Follow [AGENTS.md](../../AGENTS.md) through the [README spine](../../README.md)
   to the owning App or package. Consult concept maps relevant to the task.
2. Read the owning package manifest and Nuxt layer or module entrypoint to establish
   dependencies and registration.
3. Start at the App route, layout, middleware or server adapter.
4. Follow the adapter into its package runtime and domain owner.
5. Follow imports downward. Compare the nearest real sibling and its available
   source-owned checks.

Use [runtime-filesystem](runtime-filesystem.md) to distinguish Nuxt discovery
entrypoints from domain owners. Do not infer authority from the route, visible
brand or folder name alone.

## Current repository sources

- package.json owns package identity, dependencies, exports and commands.
- pnpm-workspace.yaml owns workspace package globs and install-script policy.
- tsconfig.base.json owns package path mapping; project App TypeScript
  configuration is shared through projects/tsconfig.projects.json.
- tools/fireux-launcher/apps.mjs discovers Apps and their development ports from
  App-owned manifests and commands. The toolbar and IDE configuration generator
  reuse this discovery; App manifests remain the command and port owners.
- tools/ide owns focused local checks and generated VS Code workspace, task and
  launch configuration. See [the IDE workflow](../../tools/ide/README.md).
- [`tools/ide/codex-map.mjs`](../../tools/ide/codex-map.mjs) derives the complete
  library, App and tool inventory, observed source spines, context entrypoints
  and declared internal dependencies. It also indexes concept maps under
  `docs/concepts/` and their heading hierarchy, linking owners through current
  context/README references and concept-section links to existing source files.
  File links retain their containing concept and ancestors, with the owning
  package/App/tool derived from the current inventory. Optional tasks use
  explicit concept IDs.
  `pnpm codex:map` prints JSON; optional thread metadata and JSON/HTML outputs
  are local snapshots, not another ownership registry or authority for task
  completion.
- `tools/firebase-release` owns shared Nuxt/Firebase artifact preparation and local
  preflight mechanics. App manifests own targets, build origins and release
  policy. The native Misebox reset still needs deployment verification. See [release tooling](../../tools/firebase-release/README.md).
- Generated Nuxt output, dist and node_modules are not authored source.

Use the [IDE workflow](../../tools/ide/README.md) for focused checks and the
[root manifest](../../package.json) for shared commands.

## Adding an App

Start from the nearest working App in the same Ecosystem. Inspect its manifest,
Nuxt configuration, runtime layers, routes and deployment configuration.
Declare its App and canonical Ecosystem identities, Firebase binding and App
brand through their existing owners. Reuse existing trusted initialization and
domain commands.

Follow [App configuration](app-config.md),
[brand assets](brand-assets.md), the relevant Ecosystem context and the
[platform map](fireux.md). Verify the changed App and its actual behavior; a
folder copy or green build alone does not prove ownership or authority.
