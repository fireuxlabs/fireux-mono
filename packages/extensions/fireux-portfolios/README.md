<!-- packages/extensions/fireux-portfolios/README.md -->
# FireUX Portfolios

The [native layer](nuxt.config.ts) supplies Granite’s investment Portfolio.
The [Portfolio model](entities/Portfolio/shared/portfolio.model.ts) holds a name and
description. Firestore supplies the ID.

[Core](../../core/fireux-core/README.md) owns authentication, admission
and AppUser participation. [Workspace](../fireux-workspace/README.md) owns
reference validation and selection. The [Portfolio
handlers](server/api/portfolio/) supply the `portfolio` reference type and
the `portfolios` collection.
The exact AppUser reference authorises Portfolio reads and [edits](entities/Portfolio/server/update.ts). Readers ignore
historical roles and legacy `owner_id` and `identity` fields.

[usePortfolio().read(id)](entities/Portfolio/composables/usePortfolio.ts) reads one Portfolio.
`update(id, changes)` returns the saved Portfolio with its ID.
[usePortfolioWorkspace](entities/Portfolio/composables/usePortfolioWorkspace.ts)
binds Detail to the first matching reference. [Granite](../../../projects/granite/granite-app/nuxt.config.ts)
owns routes and branding. The [entrance](../../../projects/granite/granite-app/app/pages/workspace/index.vue)
edits existing referenced Portfolios.

The existing [Workspace test](../../../tests/portfolio.test.js) checks bodyless
initial provisioning and private edits. Run it after building the App
from the repository root with the Auth and Firestore emulators.

```sh
firebase emulators:exec --config firebase.test.json --only auth,firestore --project demo-fireux-granite 'node --test tests/portfolio.test.js'
```


`usePortfolio().read()` lists authorised records. `create(input)` takes a name
and optional description. [Server admission](../../../docs/concepts/entities.md)
allows a bodyless first creation through Workspace only when the reference
list is empty and creation is enabled. Deletion remains denied. The
[isolated test](../../../tests/entities.test.js) exercises both operations
without creating membership or references.
