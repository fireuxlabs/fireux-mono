<!-- packages/extensions/fireux-portfolios/README.md -->
# FireUX Portfolios

The [native layer](nuxt.config.ts) supplies Granite’s investment Portfolio.
The [Portfolio model](entities/Portfolio/shared/portfolio.model.ts) holds a name,
description and optional [private logo](../fireux-workspace/README.md#private-logos).
Firestore supplies the ID.

[Core](../../core/fireux-core/README.md) validates AppUser references.
[Workspace](../fireux-workspace/README.md) owns selection.
[Portfolio handlers](server/api/portfolio/) return ID, name and description for
Collection and Detail under [configured read admission](../../core/fireux-core/README.md#collection-and-detail-reads).
[Identity](../../../docs/concepts/entities.md#private-entity-routes) uses authenticated first creation and editing. [Delete](entities/Portfolio/server/delete.ts)
requires a sole participant and rejects attached logos, child records and linked Properties
or Clients. Deletion remains isolated.

The [Workspace test](../../../tests/portfolio.test.js) requires restored
private admission, initial provisioning and edits. Once available, run
it against the built App with the Auth and Firestore emulators.

```sh
firebase emulators:exec --config firebase.test.json --only auth,firestore --project demo-fireux-granite 'node --test tests/portfolio.test.js'
```
