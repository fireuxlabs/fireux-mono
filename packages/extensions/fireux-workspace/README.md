# fireux-workspace

Workspace provides a shared Nuxt UI frame around a selected entity. The
optional native layer is `fireux-workspace/layer`. Add it beside Core and the
entity layer in the consuming App's Nuxt configuration.

Kitchen and Project operator route parents compose `LayoutsWorkspacePage` and
render child routes with `NuxtPage`. The frame supplies the dashboard
structure, responsive sidebar and content slot. The route parent supplies
navigation and header actions. Entity components acquire their records and
the entity's Nitro handler authorizes access.

The native `workspace` layout delegates to the same frame and retains its
existing props and actions slot for callers that still select that layout.

See the [Project implementation](../../../projects/fireux/fireux-app/README.md),
the [Kitchen implementation](../../../projects/misebox/misebox-app/README.md)
and the [Workspace convention](../../../docs/concepts/workspace.md).

## Historical runtime

The existing `./runtime/*` exports still point at the historical source.
This includes the old [shell](src/runtime/workspace/components/Layout.vue),
[team operations](src/runtime/workspace/server/team) and
[onboarding authority](src/runtime/workspace/server/entity/onboarding-authority.ts).
The native layer uses Nuxt discovery at the package root.
