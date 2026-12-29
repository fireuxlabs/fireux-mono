<!-- docs/concepts/workspace.md -->
# Workspace
## Context and capabilities
[Workspace](../../packages/extensions/fireux-workspace/README.md) selects the first reference
of the requested type. The server checks the App’s private binding for that
domain. The admitted App's verified AppUser must have
the exact type and ID for private access. Client selection alone grants no authority.
Anonymous and registered Firebase users have the same access to the basic
Entity fields. Readers still validate the fields they return.
Keep runtime operations separate from stored data.
## Capability conventions
Follow the [Canon](fireux.md#native-source-conventions). Acquire capability records only when needed.
## App experiences and page structure
The shared [parent page](../../packages/extensions/fireux-workspace/app/pages/workspace.vue)
renders nested pages through `NuxtPage` inside `ClientOnly`, including
[Overview](../../packages/extensions/fireux-workspace/app/pages/workspace/overview.vue).
Each App supplies its Workspace homepage. Industry Apps also serve it at `/`.
FireUX keeps its public homepage. The [layout](../../packages/extensions/fireux-workspace/app/layouts/workspace.vue)
presents the dashboard independently of membership. Sign-in belongs to Account.

## Workspace creation
[Core](../../packages/core/fireux-core/README.md#auth-and-appuser) restores Firebase identity
or starts an anonymous session. [useWorkspace()](../../packages/extensions/fireux-workspace/app/composables/useWorkspace.ts)
reads participation and selects the first reference matching `app.workspace`.
Overview can switch to another matching reference. A `workspaceId` query
selects only an ID present in that user's current App references.
Account can link a guest to a provider without changing UID.
Entry never creates an AppUser, Entity or reference. Failed reads and inaccessible
references never authorise replacement. Discard stale results on account changes.

Across the [five Apps](entities.md#workspace-entity-family), Workspace home
offers **Create X** only after a successful `GET /api/workspace` returns
`canCreate: true` and an empty `myWorkspaces` list. X is the App’s Entity.
Any reference blocks initial creation, even if its type does not match.
The [transaction](../../packages/extensions/fireux-workspace/server/create.ts)
rechecks admission and references and commits the Entity, reference and any permitted
missing participation together. Firestore supplies the ID. Capabilities supply
defaults when configuration is absent.

Workspace home shows the selected Entity and lets the user edit its name
and description. The PATCH transaction rechecks the same exact reference.
Kitchen retains Items and Menus. Existing participants can still explicitly
create additional named Projects when creation is enabled.
