<!-- packages/extensions/fireux-projects/README.md -->
# fireux-projects

The [FireUX App](../../../projects/fireux/fireux-app/README.md) uses
`fireux-projects`. See the [Canon](../../../docs/concepts/fireux.md#client-acquisition)
for acquisition and [useProject](entities/Project/composables/useProject.ts) for implementation.

- GET `/api/project` and GET `/api/project/:projectId` require a matching
  Project reference through [Workspace](../fireux-workspace/server/read.ts).
  Until existing ownership is reconciled, a missing or conflicting `owner_id`
  also denies access. [Read operations](entities/Project/server/read.ts)
  expose only ID, name and description.
- [Project Workspace](entities/Project/composables/useProjectWorkspace.ts)
  reads Detail for the Project selected by Workspace. Entry never creates one.
  When [Workspace creation](../fireux-workspace/README.md) is enabled, a
  separate bodyless POST `/api/project` establishes **My Project** with an
  empty description.
- `useProjectCollection()` reads Projects and supports explicit named creation
  through POST `/api/project` for existing participants.
  [Creation](entities/Project/server/create.ts) checks App admission and participation
  in the transaction. Only default creation can establish missing participation. The verified UID supplies
  `owner_id`. Firestore generates each Project ID.

The standalone page passes its route ID to
[ProjectDetail](entities/Project/components/Detail.vue) for `useProject(id)`.
