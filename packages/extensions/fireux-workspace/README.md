# fireux-workspace

Workspace applies the [Nuxt UI Dashboard pattern](https://dashboard-template.nuxt.dev/)
to the environment for managing an entity. The
optional native layer is `fireux-workspace/layer`. Add it beside Core and the
entity layer in the consuming App's Nuxt configuration.

The [fallback Workspace layout](app/layouts/workspace.vue) and both App layouts
render the [Shell](app/components/Workspace/Shell.vue). It composes
`UDashboardGroup`, the [Sidebar](app/components/Workspace/Sidebar.vue),
`UDashboardPanel` and `UDashboardNavbar`. The Shell renders page content in
the panel’s `body` slot and passes its `entity` slot to the Sidebar’s default
slot above Account.

The Sidebar links the App wordmark to `/workspace`, combines Overview with
entity navigation supplied through `items`, and links Account to `/account`
when the route exists. Misebox supplies Kitchen Settings and the Kitchen
pill. FireUX Platform supplies the Project pill. Each App owns its routes.
Both render the shared [Overview](app/components/Workspace/Overview.vue)
from AppUser `myWorkspaces` without acquiring entities in the page.

Each owning layout calls `provideWorkspace()` once to supply Auth and
the shared `appUserDetail` acquisition through Vue context. See the
[identity and membership states](../../../docs/concepts/workspace.md#context-and-capabilities).
Descendants use `useWorkspace()`. Kitchen and Project acquisition stay with
their respective Entities.

## Historical runtime

The existing `./runtime/*` exports still point at the historical source.
This includes the old [shell](src/runtime/workspace/components/Layout.vue),
[team operations](src/runtime/workspace/server/team) and
[onboarding authority](src/runtime/workspace/server/entity/onboarding-authority.ts).
The native layer uses Nuxt discovery at the package root.
