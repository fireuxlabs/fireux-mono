<!-- packages/extensions/fireux-properties/README.md -->
# FireUX Properties

The [native layer](nuxt.config.ts) owns [Property](entities/Property/) for
[BuenoHost](../../../projects/buenohost/buenohost-app/nuxt.config.ts).
The [Property model](entities/Property/shared/property.model.ts) holds a name and
description. Firestore supplies the ID.

[Core](../../core/fireux-core/README.md) owns authentication, App admission
and AppUser participation. [Workspace](../fireux-workspace/README.md) owns
reference validation and [selection](../fireux-workspace/app/composables/useWorkspace.ts).
[useProperty().read(id)](entities/Property/composables/useProperty.ts) reads one Property.
`update(id, changes)` returns the saved Property with its ID.
[usePropertyWorkspace](entities/Property/composables/usePropertyWorkspace.ts)
binds Detail to the selected reference. The [handlers](server/api/property/)
use the verified caller’s exact `property` reference in the admitted App for private
reads in `properties`. [PATCH](entities/Property/server/update.ts) rechecks that
reference in the transaction before editing name or description. The separate [POST /api/property](server/api/property/index.post.ts)
creates the first Property, its reference and missing participation together. Reads leave records alone.

After building BuenoHost, run the [isolated test](../../../tests/property.test.js)
from the repository root with the Auth and Firestore emulators.

```sh
firebase emulators:exec --config firebase.test.json --only auth,firestore --project demo-fireux-buenohost 'node --test tests/property.test.js'
```

## Historical consumers

The [package](package.json) exports only the native Property layer. The
historical Property and Portfolio implementation has retired. Readers ignore
legacy `owner_id` and `identity` fields when selecting referenced Properties.
Preserve existing relationships for capability review.
[Portfolio](../fireux-portfolios/README.md) is independent.

`useProperty().read()` lists only referenced properties. `create()` accepts no fields
and can establish the first reference. The [isolated Entity test](../../../tests/entities.test.js)
uses named creation and clean deletion without provisioning a Workspace.
Deletion remains disabled outside that test.
