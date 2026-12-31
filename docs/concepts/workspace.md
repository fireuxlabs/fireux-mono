<!-- docs/concepts/workspace.md -->
# Workspace
## Context and capabilities
[Workspace](../../packages/extensions/fireux-workspace/README.md) selects the first reference
of the requested type. An App may manage several types. The trusted route
specifies the type. The admitted App's verified AppUser must have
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
selects only an ID present in that user's current App references of the
configured type. Sidebar, wordmark and footer links retain the validated ID
on navigation and reload. Revocation falls back to the first remaining match.
Account can link a guest to a provider without changing UID.
Entry never creates an AppUser, Entity or reference. Failed reads and inaccessible
references never authorise replacement. Discard stale results on account changes.

Across the [five Apps](entities.md#workspace-entity-family), each
`useXWorkspace()` reads the selected Entity with `useX().read(entityId)`.
The shared [Detail](../../packages/extensions/fireux-workspace/app/components/Workspace/Detail.vue)
shows its name and description, handles missing selection and offers retry
on failed reads. All five derive the footer identity from a successful read
matching the selected ID. Kitchen and Project can display a
[private logo](../../packages/extensions/fireux-workspace/README.md#private-logos)
in the Workspace card. The ordinary Pill provides the initials fallback.

With the [Auth and Firestore emulators](entities.md#private-entity-routes),
users can create their first Entity and edit its name and description in all
five Apps. The form requires a successful membership read, `canCreate` and
no references of the selected type.
The [AppUser operation](../../packages/core/fireux-core/entities/AppUser/server/create.ts)
rechecks the active global App and typed references in the same transaction
as the Entity insert and reference attachment. Workspace refreshes participation
and opens the attached Entity after 201 or a concurrent first creation (204).
Only the Project API accepts `intent=additional` for existing participants.
The form never sends it. Hosted writes remain blocked. Kitchen currency
and Menu translation settings remain unavailable.
