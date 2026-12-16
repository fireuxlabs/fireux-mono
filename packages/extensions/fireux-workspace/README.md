# fireux-workspace

Workspace applies the [Nuxt UI Dashboard pattern](https://dashboard-template.nuxt.dev/)
to the environment for managing an entity. The
optional native layer is `fireux-workspace/layer`. Add it beside Core and the
entity layer in the consuming App's Nuxt configuration.

Pages declare the [shared layout](app/layouts/workspace.vue). Nuxt discovers
each App's scriptless `WorkspaceLayout`. [useWorkspace](app/composables/useWorkspace.ts)
supplies keyed membership and Auth. Only the [entrance](app/composables/useWorkspaceEntrance.ts)
establishes missing membership and coordinates explicit first Entity creation.

Misebox and Platform include [Overview](app/components/Workspace/Overview.vue).
Bären supplies its directory link and acquires its designated Kitchen explicitly.
See [Workspace composition](../../../docs/concepts/workspace.md#context-and-capabilities).

## Historical runtime

The existing `./runtime/*` exports still point at the historical source.
This includes the old [shell](src/runtime/workspace/components/Layout.vue),
[team operations](src/runtime/workspace/server/team) and
[onboarding authority](src/runtime/workspace/server/entity/onboarding-authority.ts).
The native layer uses Nuxt discovery at the package root.
