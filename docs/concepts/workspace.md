<!-- docs/concepts/workspace.md -->
# Workspace
## Context and capabilities
[Workspace](../../packages/extensions/fireux-workspace/README.md) selects the first reference
of the requested type. On the server, the admitted App's verified AppUser must have
the exact type and ID for private access. Client selection alone grants no authority.
See [Project](../../packages/extensions/fireux-projects/README.md) for the temporary ownership check.
Each Entity Workspace returns the original `workspace` alongside its selected
ID, Detail and reactive Entity. Keep runtime operations separate from stored data.
## Capability conventions
Follow the [Canon](fireux.md#native-source-conventions). Acquire capability records only when needed.
## App experiences and page structure
The [shared layout](../../packages/extensions/fireux-workspace/app/layouts/workspace.vue) renders the App’s `WorkspaceLayout` with one page slot.
Each [App entrance](../../projects/buenohost/buenohost-app/app/pages/workspace/index.vue)
calls `useXWorkspace()` and displays Detail inside `ClientOnly`.
Industry Apps alias this page to `/`. FireUX keeps its public homepage.
Any mounted Entity Workspace consumer can establish the Workspace, including
footers on Overview and direct capability routes. Standalone `useWorkspace()`
reads references only. Account can link a guest to a provider without changing UID.
The [Sidebar](../../packages/extensions/fireux-workspace/app/components/Workspace/Sidebar.vue)
renders the Entity footer slot and the shared Account menu.
## Workspace creation
[Workspace acquisition](../../packages/extensions/fireux-workspace/server/api/workspace/index.get.ts)
reports participation and references without writing. Given an Entity type,
[useWorkspace](../../packages/extensions/fireux-workspace/app/composables/useWorkspace.ts)
waits for Firebase restoration, starts anonymous Auth if needed and restores the
selected Entity. Concurrent consumers share initialisation. A change of account
cancels stale work, and sign-out does not immediately start a new guest session.
Only a successful, account-matched read with an empty reference
list permits automatic first creation
through a bodyless Entity POST. [The transaction](../../packages/extensions/fireux-workspace/server/create.ts)
rechecks admission and references and commits missing participation, the Entity
and its reference together. Failure or an inaccessible reference never authorises
replacement. Firestore supplies the ID. Start with a name, empty description and
any required authority fields. Capabilities supply defaults when configuration
is absent. Named Project creation requires existing participation.
