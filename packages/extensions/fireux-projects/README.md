<!-- packages/extensions/fireux-projects/README.md -->
# fireux-projects

The [FireUX App](../../../projects/fireux/fireux-app/README.md) uses
`fireux-projects`. See the [Canon](../../../docs/concepts/fireux.md#client-acquisition)
for acquisition and [useProject](entities/Project/composables/useProject.ts) for implementation.

- GET `/api/project` and `/api/project/[id]` require [configured read admission](../../core/fireux-core/README.md#collection-and-detail-reads).
  The [reader](entities/Project/server/read.ts) projects the document ID,
  name and description independently of Workspace membership.
- `useProject().read()` acquires the collection. `read(id)` acquires one Project.
- `useProject().create(input)` and `update(id, changes)` use the authenticated
  [emulator-only mutation routes](../../../docs/concepts/entities.md#private-entity-routes).
  PATCH checks
  the active App, the caller’s typed reference and the Project in one transaction.
- [Creation](server/api/project/index.post.ts) combines the [Project insert](entities/Project/server/create.ts)
  and Core AppUser attachment in one transaction. The first Project requires
  an active global App and no existing Project reference. Additional creation
  requires explicit `intent=additional` and existing participation.
- [Private Workspace logos](../fireux-workspace/README.md#private-logos) require
  the Storage emulator. Remove an attached logo before deleting the Project.
- `useProject().delete(id)` requires exactly one matching reference across
  Apps, held by the caller. [Delete](entities/Project/server/delete.ts) rejects
  Projects linked to an Ecosystem or containing child records. It removes the
  Project and its reference in one transaction and returns HTTP 204.
- The [isolated test](../../../tests/project-mutations.test.js) exercises the
  three mutation handlers with Auth and Firestore emulators. Hosted writes return HTTP 503.
