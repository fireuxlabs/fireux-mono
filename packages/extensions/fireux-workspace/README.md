# fireux-workspace

Workspace provides a shared Nuxt UI frame around a selected entity. The
optional native layer is `fireux-workspace/layer`. Add it beside Core and the
entity layer in the consuming App's Nuxt configuration.

The native `workspace` layout takes a title, a return link to the
entity's collection and optional native Nuxt UI navigation items. The App owns the nested routes, whose URL supplies the
selected ID. The layout renders the active child through its slot. The entity
component acquires the record, and the entity's Nitro handler authorizes access.

See the [Project implementation](../../../projects/fireux/fireux-app/README.md),
the [Kitchen implementation](../../../projects/misebox/misebox-app/README.md)
and the [Workspace convention](../../../docs/concepts/workspace.md).

## Historical runtime

The existing `./runtime/*` exports still point at the historical source.
This includes the old [shell](src/runtime/workspace/components/Layout.vue),
[team operations](src/runtime/workspace/server/team) and
[onboarding authority](src/runtime/workspace/server/entity/onboarding-authority.ts).
The native layer uses Nuxt discovery at the package root.
