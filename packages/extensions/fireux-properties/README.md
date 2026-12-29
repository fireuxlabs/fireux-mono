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
reference in the transaction before editing name or description.

The existing [Workspace test](../../../tests/property.test.js) checks bodyless
initial provisioning and private edits. Run it after building the App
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


`useProperty().read()` lists authorised records. `create(input)` takes a name
and optional description. [Server admission](../../../docs/concepts/entities.md)
allows a bodyless first creation through Workspace only when the reference
list is empty and creation is enabled. Deletion remains denied. The
[isolated test](../../../tests/entities.test.js) exercises both operations
without creating membership or references.
