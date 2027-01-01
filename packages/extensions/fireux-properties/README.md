<!-- packages/extensions/fireux-properties/README.md -->
# FireUX Properties

The [native layer](nuxt.config.ts) owns [Property](entities/Property/) for
[BuenoHost](../../../projects/buenohost/buenohost-app/nuxt.config.ts).
The [Property model](entities/Property/shared/property.model.ts) holds a name,
description and optional [private logo](../fireux-workspace/README.md#private-logos).
Firestore supplies the ID.

[Core](../../core/fireux-core/README.md) validates AppUser references.
[Workspace](../fireux-workspace/README.md) owns selection.
[Property handlers](server/api/property/) return ID, name and description for
Collection and Detail under [configured read admission](../../core/fireux-core/README.md#collection-and-detail-reads).
[Identity](../../../docs/concepts/entities.md#private-entity-routes) uses authenticated first creation and editing. [Delete](entities/Property/server/delete.ts)
requires a sole participant and a valid name and description. Unexpected fields,
reservations, reservation nights, other child records and linked compliance
records, documents or tasks block deletion. Only an empty `identity` map
is allowed after removing a logo.
Deletion remains isolated.

The [Workspace test](../../../tests/property.test.js) requires restored
private admission, initial provisioning and edits. Once available, run
it against the built App with the Auth and Firestore emulators.

```sh
firebase emulators:exec --config firebase.test.json --only auth,firestore --project demo-fireux-buenohost 'node --test tests/property.test.js'
```

## Historical consumers

The [package](package.json) exports only the native Property layer. The
historical Property and Portfolio implementation has retired. Readers ignore
legacy `owner_id` and `identity` fields when selecting referenced Properties.
Preserve existing relationships for capability review.
[Portfolio](../fireux-portfolios/README.md) is independent.
