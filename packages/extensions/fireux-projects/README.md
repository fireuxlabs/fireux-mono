<!-- packages/extensions/fireux-projects/README.md -->
# fireux-projects

The [FireUX App](../../../projects/fireux/fireux-app/README.md) uses
`fireux-projects`. See the [Canon](../../../docs/concepts/fireux.md#client-acquisition)
for acquisition and [useProject](entities/Project/composables/useProject.ts) for implementation.

- GET `/api/project` and `/api/project/[id]` require [configured read admission](../../core/fireux-core/README.md#collection-and-detail-reads).
  The [reader](entities/Project/server/read.ts) projects the document ID,
  name and description independently of Workspace membership.
- `useProject().read()` acquires the collection. `read(id)` acquires one Project.
- `update(id, changes, signal?)` uses authenticated PATCH. The handler checks
  the active App, the caller’s typed reference and the Project in one transaction.
- [Creation](server/api/project/index.post.ts) combines the [Project insert](entities/Project/server/create.ts)
  and Core AppUser attachment in one transaction. The first Project requires
  an active global App and no existing Project reference. Additional creation
  requires explicit `intent=additional` and existing participation.
- The [isolated test](../../../tests/project-mutations.test.js) exercises both handlers
  with Firebase Auth and Firestore emulators. Registered mutations return HTTP 503.
  Keep client creation disconnected until [reference integrity](../../../docs/concepts/entities.md#private-entity-routes)
  has been verified.
