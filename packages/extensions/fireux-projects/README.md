# fireux-projects

The [FireUX App](../../../projects/fireux/fireux-app/README.md) uses
`fireux-projects/layer`. [useProject()](entities/Project/composables/useProject.ts)
establishes scope without reading. Invoke `.collection()` or `.detail(projectId)`
independently during setup following the [client acquisition convention](../../../docs/concepts/fireux.md#client-acquisition).

- GET `/api/project` lists owned Projects. GET `/api/project/:projectId` reads
  one. Both require Firebase authentication and match `owner_id`
  against the verified UID. [Read operations](entities/Project/server/read.ts)
  expose only the document ID, name and description.
- [Project Workspace](entities/Project/composables/useProjectWorkspace.ts)
  follows the [Workspace creation convention](../../../docs/concepts/workspace.md#workspace-creation).
  An explicit POST `/api/project/workspace/provision` establishes **My Project** with an
  empty description. The first Project reference selects one shared Detail
  for the footer and entrance. The reference alone grants no read access.
- Collection uses POST `/api/project` for explicit creation. Both routes share
  [one operation](entities/Project/server/create.ts). Core checks the active
  FireUX App and membership inside the transaction. The verified UID supplies
  `owner_id`. Firestore generates each Project ID.

The standalone page supplies its own Detail acquisition to the same
[ProjectDetail](entities/Project/components/Detail.vue) presentation.
