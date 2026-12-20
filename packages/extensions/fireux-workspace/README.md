# fireux-workspace

Workspace applies the [Nuxt UI Dashboard pattern](https://dashboard-template.nuxt.dev/)
to the environment for managing an entity. The
optional native layer is `fireux-workspace/layer`. Add it beside Core and the
entity layer in the consuming App's Nuxt configuration.

Pages declare the [shared layout](app/layouts/workspace.vue). Nuxt discovers
each App's `WorkspaceLayout`. [useWorkspace](app/composables/useWorkspace.ts)
uses Core Auth and reads [`GET /api/workspace`](server/api/workspace/index.get.ts)
by App and UID. A supplied type selects the first matching reference.
[Shared reads](server/read.ts) check admission and membership, batch referenced
documents and check the exact target again inside write transactions. Only the
owning server supplies the App, type and collection. Entities shape their responses.
[Transactional creation](server/create.ts) writes the Entity, reference and any
missing Core participation atomically. Default creation requires an empty
reference list. GET reports `participating` and never writes. A mounted
`useWorkspace(type)` restores the session and establishes a guest and first
Entity when needed. Pages, footers and editors share this work. A standalone
`useWorkspace()` reads references only. Overview also mounts a typed footer.
Consume Auth directly from Core.

The [Workspace Apps](../../../docs/concepts/entities.md#workspace-entity-family) use the [shared Sidebar](app/components/Workspace/Sidebar.vue)
with [Overview](app/components/Workspace/Overview.vue), domain navigation and a domain Footer.
See [Workspace composition](../../../docs/concepts/workspace.md#context-and-capabilities).

## Historical runtime

The existing `./runtime/*` exports still point at the historical source.
This includes the old [shell](src/runtime/workspace/components/Layout.vue),
[team operations](src/runtime/workspace/server/team) and
[onboarding authority](src/runtime/workspace/server/entity/onboarding-authority.ts).
The native layer uses Nuxt discovery at the package root.
