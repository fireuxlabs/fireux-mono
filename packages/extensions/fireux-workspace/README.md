# fireux-workspace

Workspace applies the [Nuxt UI Dashboard pattern](https://dashboard-template.nuxt.dev/)
to the environment for managing an entity. The
optional native layer is `fireux-workspace/layer`. Add it beside Core and the
entity layer in the consuming App's Nuxt configuration.

Kitchen and Project operator route parents compose `LayoutsWorkspace` and
render child routes with `NuxtPage`. The frame supplies the dashboard
structure, responsive sidebar and content slot. The route parent supplies
navigation and header actions. Entity components acquire their records and
the entity's Nitro handler authorizes access.

The native `workspace` layout delegates to the same frame. It accepts
`navigation` and forwards the `brand`, `entity` and `actions` slots from its caller.
The optional `brand` slot supplies the contents of the sidebar home link.
Without a slot, the link shows the App name or frame title.
The optional `entity` slot sits in the sidebar footer above Account. The
consumer supplies the entity display and any switching behavior.
The navbar's collection action appears when the caller supplies its link and
label. The `actions` slot can supply a custom navbar action.

See the [Project implementation](../../../projects/fireux/fireux-app/README.md),
the [Kitchen implementation](../../../projects/misebox/misebox-app/README.md)
and the [Workspace convention](../../../docs/concepts/workspace.md).

## Historical runtime

The existing `./runtime/*` exports still point at the historical source.
This includes the old [shell](src/runtime/workspace/components/Layout.vue),
[team operations](src/runtime/workspace/server/team) and
[onboarding authority](src/runtime/workspace/server/entity/onboarding-authority.ts).
The native layer uses Nuxt discovery at the package root.
