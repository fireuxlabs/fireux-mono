<!-- packages/extensions/fireux-clients/README.md -->
# FireUX Clients

[Client](entities/Client/) is the Workspace Entity
for [FairTrace](../../../projects/fairtrace/fairtrace-app/README.md).
The [layer](nuxt.config.ts) registers its components and composables.
[Client handlers](server/api/client/) return ID, name and description for
Collection and Detail under [configured read admission](../../core/fireux-core/README.md#collection-and-detail-reads).
[Identity](../../../docs/concepts/entities.md#private-entity-routes) uses authenticated first creation and editing. [Delete](entities/Client/server/delete.ts)
requires a sole participant and a valid name and description. Unexpected
fields, linked tasks and child records block deletion. Remove the
[private logo](../fireux-workspace/README.md#private-logos) first. The empty
`identity` map left after removal is allowed. Deletion remains isolated. [Workspace](../fireux-workspace/README.md) still reads participation.

Run `node --test tests/client.test.js` from the repository root. The
[Client test](../../../tests/client.test.js) exercises the handlers with
fictional identities and in-memory documents. It checks participation
and the unavailable routes without connecting to Firebase.
