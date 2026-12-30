<!-- packages/extensions/fireux-projects/README.md -->
# fireux-projects

The [FireUX App](../../../projects/fireux/fireux-app/README.md) uses
`fireux-projects`. See the [Canon](../../../docs/concepts/fireux.md#client-acquisition)
for acquisition and [useProject](entities/Project/composables/useProject.ts) for implementation.

- GET `/api/project` and `/api/project/[id]` require [configured read admission](../../core/fireux-core/README.md#collection-and-detail-reads).
  The [reader](entities/Project/server/read.ts) projects the document ID,
  name and description independently of Workspace membership.
- `useProject().read()` acquires the collection. `read(id)` acquires one Project.
  Mutations return HTTP 503, including [initial and additional creation](server/api/project/index.post.ts).
  See [private Entity routes](../../../docs/concepts/entities.md#private-entity-routes)
  for the requirements to restore them. The [Project model](entities/Project/shared/project.model.ts)
  and [creation operation](entities/Project/server/create.ts) remain independent of participation.
