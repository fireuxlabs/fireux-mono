<!-- packages/extensions/fireux-properties/README.md -->
# FireUX Properties

The [native layer](nuxt.config.ts) owns [Property](entities/Property/) for
[BuenoHost](../../../projects/buenohost/buenohost-app/nuxt.config.ts).
The [model](entities/Property/server/property.model.ts) holds a name and
description. Firestore supplies the ID.

[Core](../../core/fireux-core/README.md) owns authentication, App admission
and AppUser participation. [Workspace](../fireux-workspace/README.md) owns
reference validation and [selection](../fireux-workspace/app/composables/useWorkspace.ts).
[useProperty(id)](entities/Property/composables/useProperty.ts) reads one Property.
[usePropertyWorkspace](entities/Property/composables/usePropertyWorkspace.ts)
binds Detail to the selected reference. The [handlers](server/api/property/)
use the verified BuenoHost AppUser’s exact `property` reference for private
reads in `properties`. The separate [POST /api/property](server/api/property/index.post.ts)
creates the first Property, its reference and missing participation together. Reads leave records alone.

After building BuenoHost, run the [isolated test](../../../tests/property.test.js)
from the repository root with the Auth and Firestore emulators.

```sh
firebase emulators:exec --config firebase.test.json --only auth,firestore --project demo-fireux-buenohost 'node --test tests/property.test.js'
```

## Historical consumers

The [package](package.json) exports only `fireux-properties`.
The [historical layer](legacy/nuxt.config.ts) and its Entity sources remain
outside native discovery. Deferred consumers of those exports require migration.
Existing relationships require separate review. Native Portfolio belongs to
`fireux-portfolios`. See the [Workspace family](../../../docs/concepts/entities.md#workspace-entity-family).
