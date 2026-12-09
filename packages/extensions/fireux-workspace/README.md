# fireux-workspace

Workspace applies the [Nuxt UI Dashboard pattern](https://dashboard-template.nuxt.dev/)
to the environment for managing an entity. The
optional native layer is `fireux-workspace/layer`. Add it beside Core and the
entity layer in the consuming App's Nuxt configuration.

The native [Workspace layout](app/layouts/workspace.vue) provides context
and uses a Nuxt UI dashboard group, panel and navbar. The panel renders the
page's content slot. The [sidebar](app/components/Workspace/DashboardSidebar.vue)
shows the App wordmark, navigation and account identity. FireUX Platform and
Misebox supply native pages at `/workspace/overview`, `/workspace/identity`,
`/workspace/team` and `/workspace/settings`.
The sidebar renders the four generic links for guests and signed-in users.
App layouts compose the [shared dashboard](app/components/Workspace/Dashboard.vue)
and pass their domain menu through its `navigation` slot. The App owns the
destination pages. The sidebar uses the saved User name and avatar when
available and the Firebase Auth identity otherwise.

`provideWorkspace()` provides Auth, User, and AppUser through Vue context.
Descendants use `useWorkspace()`. The sidebar reads `auth.user` and
`user.detail.data`. The shared layout works before an App supplies an
Entity ID. Kitchen and Project acquisition stays with their respective Entities.

## Historical runtime

The existing `./runtime/*` exports still point at the historical source.
This includes the old [shell](src/runtime/workspace/components/Layout.vue),
[team operations](src/runtime/workspace/server/team) and
[onboarding authority](src/runtime/workspace/server/entity/onboarding-authority.ts).
The native layer uses Nuxt discovery at the package root.
