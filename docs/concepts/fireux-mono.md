# FireUX Mono repository map

Updated: 2026-11-15
Ref: af9b9a2e8
Role: map, not canon

## Purpose and navigation

Map the repository's package lanes and the shortest path from an App entrypoint
to its owning package. For the platform stack, start at
[FireUX Canon](fireux.md). The native reset uses the
[Core README](../../packages/core/fireux-core/README.md) and
[development checkpoint](../roadmaps/fireux-priorities.md#current-checkpoint)
for its active source and consumers. The wider workspace includes historical
composition and imports awaiting migration.

- [App composition](fireux.md#active-spine)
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

Apps own routes and compose named layouts around page content. Introduce a
provider only for a demonstrated responsibility with actual consumers.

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

## Current repository sources

- package.json owns package identity, dependencies, exports and commands.
- pnpm-workspace.yaml owns workspace package globs and install-script policy.
- tsconfig.base.json owns package path mapping; project App TypeScript
  configuration is shared through projects/tsconfig.projects.json.
- App manifests define development commands and ports. VS Code tasks and
  debug configurations are maintained directly.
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
