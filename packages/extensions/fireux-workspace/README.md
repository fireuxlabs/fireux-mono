# fireux-workspace

Workspace applies the [Nuxt UI Dashboard pattern](https://dashboard-template.nuxt.dev/)
to the environment for managing an entity. The
optional native layer is `fireux-workspace/layer`. Add it beside Core and the
entity layer in the consuming App's Nuxt configuration.

The native [`workspace` layout](app/layouts/workspace.vue) composes the
[sidebar](app/components/Workspace/DashboardSidebar.vue) and
[panel](app/components/Workspace/DashboardPanel.vue) in a Nuxt UI dashboard
group. The sidebar shows the App wordmark. In Apps with an
`/account` page, the sidebar footer links to it and shows the signed-in user's
avatar and name. Signed-out visitors see the same link with a generic user icon.

`useWorkspace()` supplies the greeting. Domain Workspace composables supply
their Entity name, and the route declares the resulting greeting in its page
metadata. The layer provides it to the panel through Vue context.

## Historical runtime

The existing `./runtime/*` exports still point at the historical source.
This includes the old [shell](src/runtime/workspace/components/Layout.vue),
[team operations](src/runtime/workspace/server/team) and
[onboarding authority](src/runtime/workspace/server/entity/onboarding-authority.ts).
The native layer uses Nuxt discovery at the package root.
