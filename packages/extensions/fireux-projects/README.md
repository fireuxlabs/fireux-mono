# fireux-projects

The [FireUX App](../../../projects/fireux/fireux-app/README.md) uses
`fireux-projects/layer`. See the [Canon](../../../docs/concepts/fireux.md#client-acquisition)
for acquisition and [useProject](entities/Project/composables/useProject.ts) for implementation.

- GET `/api/project` and GET `/api/project/:projectId` require a matching
  Project reference through [Workspace](../fireux-workspace/server/read.ts).
  Until existing ownership is reconciled, a missing or conflicting `owner_id`
  also denies access. [Read operations](entities/Project/server/read.ts)
  expose only ID, name and description.
- [Project Workspace](entities/Project/composables/useProjectWorkspace.ts)
  follows the [Workspace creation convention](../../../docs/concepts/workspace.md#workspace-creation).
  A bodyless POST `/api/project` establishes **My Project** with an
  empty description. The first Project reference selects one shared Detail
  for the footer and entrance.
- Collection sends named input to POST `/api/project` for existing participants.
  [Creation](entities/Project/server/create.ts) checks App admission and participation
  in the transaction. Only default creation can establish missing participation. The verified UID supplies
  `owner_id`. Firestore generates each Project ID.

The standalone page supplies its own Detail acquisition to the same
[ProjectDetail](entities/Project/components/Detail.vue) presentation.
