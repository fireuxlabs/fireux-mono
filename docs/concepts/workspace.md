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
The [Team roster](../../packages/extensions/fireux-team/README.md) belongs to
the selected Entity. Roster entries describe people and their work.
Adding or deactivating a roster entry leaves AppUser participation unchanged.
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
reads participation and keeps the selection in memory per App, UID and type.
Additional families use page metadata `workspace`. The default remains
`app.workspace`. Overview can select a matching reference without changing
the URL. A full reload or revoked choice selects the first authorised match.
Account can link a guest to a provider without changing UID.
Workspace reads never create an AppUser, Entity or reference. Failed reads and inaccessible
references never authorise replacement. Discard stale results on account changes.

The shared [Identity page](../../packages/extensions/fireux-workspace/app/pages/workspace/identity.vue)
uses the layout’s selected record and actions for Project, Kitchen, Property,
Portfolio, Client, Supplier and Agency. [Live reads](../../packages/extensions/fireux-workspace/README.md#live-records-and-tasks)
follow the authorised selection across all seven families. The
[Core listener](../../packages/core/fireux-core/app/composables/useFirestoreDocument.ts)
uses the App’s named database. Each Entity’s `read(id, 'live')` supplies its
collection and permitted [Identity fields](../../packages/extensions/fireux-workspace/shared/identity.ts).
The Workspace adapter supplies the ID only for the matching App and route type.
The [editor](../../packages/extensions/fireux-workspace/app/components/Workspace/Identity/Edit.vue)
supports website, email, telephone, address, the selected type’s details and
a [private logo](../../packages/extensions/fireux-workspace/README.md#private-logos)
with an initials fallback. Only a successful read matching the selected ID
supplies the saved identity.

Creation requires a successful membership read, `canCreate` and
no references of the selected type. Entering Identity uses “My” and the Entity
label for first creation and stays on Identity. The [FireUX Project entry](../../projects/fireux/fireux-app/app/pages/workspace/index.vue)
supplies “My Project” on explicit Workspace entry instead of asking for a name.
The public landing never requests creation.
The [AppUser operation](../../packages/core/fireux-core/entities/AppUser/server/create.ts)
rechecks the active global App and typed references in the same transaction
as the Entity insert and reference attachment. Workspace refreshes participation
and opens the attached Entity after 201 or a concurrent first creation (204).
Only the Project API accepts `intent=additional` for existing participants.
The form never sends it. First creation and Identity edits use the authenticated SDK.
Additional Project creation and parent deletion remain isolated.

## Settings

[Settings](../../packages/extensions/fireux-workspace/app/pages/workspace/settings.vue)
does not provision a Workspace. The operator can set the selected Workspace’s
[currency](../../packages/extensions/fireux-workspace/server/currency.ts) once. There is
no default, conversion or change to existing prices. The [regional editor](../../packages/extensions/fireux-workspace/app/components/Workspace/Regional.vue)
also supports an optional IANA time zone and English regional format.
Only the selected Workspace receives these preferences. Date-only deadlines
remain on the entered day regardless of time zone.
