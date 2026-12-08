# fireux-workspace

Workspace applies the [Nuxt UI Dashboard pattern](https://dashboard-template.nuxt.dev/)
to the environment for managing an entity. The
optional native layer is `fireux-workspace/layer`. Add it beside Core and the
entity layer in the consuming App's Nuxt configuration.

The native [Workspace layout](app/layouts/workspace.vue) provides the context
and composes the [sidebar](app/components/Workspace/DashboardSidebar.vue)
and [panel](app/components/Workspace/DashboardPanel.vue) in a Nuxt UI
dashboard group. The sidebar shows the App wordmark and links to `/account`
when that route exists. It prefers the saved User avatar and falls back to
the Firebase provider photo. The panel renders a Workspace navbar and the
page’s content slot.

`provideWorkspace()` provides Core Auth, the FireUX User profile, and the
current AppUser membership through Vue context. Descendants consume that
context with `useWorkspace()`. Firebase identity lives at `auth.user`.
Entity acquisition stays with the Entity and its consuming page. Sidebar
identity presentation still requires alignment with `user.detail.data`;
see the [Workspace Foundation checkpoint](../../../docs/roadmaps/fireux-priorities.md#current-checkpoint).

## Historical runtime

The existing `./runtime/*` exports still point at the historical source.
This includes the old [shell](src/runtime/workspace/components/Layout.vue),
[team operations](src/runtime/workspace/server/team) and
[onboarding authority](src/runtime/workspace/server/entity/onboarding-authority.ts).
The native layer uses Nuxt discovery at the package root.
