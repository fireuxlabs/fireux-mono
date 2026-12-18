# fireux-workspace

Workspace applies the [Nuxt UI Dashboard pattern](https://dashboard-template.nuxt.dev/)
to the environment for managing an entity. The
optional native layer is `fireux-workspace/layer`. Add it beside Core and the
entity layer in the consuming App's Nuxt configuration.

Pages declare the [shared layout](app/layouts/workspace.vue). Nuxt discovers
each App's `WorkspaceLayout`. [useWorkspace](app/composables/useWorkspace.ts)
supplies Auth and reads [`GET /api/workspace`](server/api/workspace/index.get.ts)
by App and UID. [Reference validation](server/read.ts) is shared with
transactional Entity creation. Reads never create membership or Entities.

Misebox and Platform use the [shared Sidebar](app/components/Workspace/Sidebar.vue)
with [Overview](app/components/Workspace/Overview.vue), domain navigation and a domain Footer.
See [Workspace composition](../../../docs/concepts/workspace.md#context-and-capabilities).

## Historical runtime

The existing `./runtime/*` exports still point at the historical source.
This includes the old [shell](src/runtime/workspace/components/Layout.vue),
[team operations](src/runtime/workspace/server/team) and
[onboarding authority](src/runtime/workspace/server/entity/onboarding-authority.ts).
The native layer uses Nuxt discovery at the package root.
