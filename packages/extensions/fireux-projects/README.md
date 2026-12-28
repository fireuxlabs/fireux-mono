<!-- packages/extensions/fireux-projects/README.md -->
# fireux-projects

The [FireUX App](../../../projects/fireux/fireux-app/README.md) uses
`fireux-projects`. See the [Canon](../../../docs/concepts/fireux.md#client-acquisition)
for acquisition and [useProject](entities/Project/composables/useProject.ts) for implementation.

- GET `/api/project` and GET `/api/project/:id` require a matching
  Project reference through [Workspace](../fireux-workspace/server/read.ts).
  [Read operations](entities/Project/server/read.ts) ignore historical `owner_id` and
  expose only ID, name and description.
- [PATCH](entities/Project/server/update.ts) edits name and description after rechecking
  the exact Project reference inside the write transaction. It returns the saved Project.
- [Project Workspace](entities/Project/composables/useProjectWorkspace.ts)
  reads Detail for the Project selected by Workspace. Entry never creates one.
  When [Workspace creation](../fireux-workspace/README.md) is enabled, a
  separate bodyless POST `/api/project` establishes **My Project** with an
  empty description.
- `useProject().read()` reads Projects and `useProject().create(input)` supports named creation
  through POST `/api/project` for existing participants.
  [Creation](entities/Project/server/create.ts) checks App admission and participation
  in the transaction. Only default creation can establish missing participation.
  New Projects use the [Project model](entities/Project/shared/project.model.ts)
  for name and description. Firestore generates the ID.

The standalone page passes its route ID to
[ProjectDetail](entities/Project/components/Detail.vue) for `useProject().read(id)`.

A reference permits basic edits. Project deletion is denied outside the isolated Entity test.
