<!-- packages/extensions/fireux-portfolios/README.md -->
# FireUX Portfolios

The [native layer](nuxt.config.ts) supplies Granite’s investment Portfolio.
The [Portfolio model](entities/Portfolio/shared/portfolio.model.ts) holds a name and
description. Firestore supplies the ID.

[Core](../../core/fireux-core/README.md) owns authentication, admission
and AppUser participation. [Workspace](../fireux-workspace/README.md) owns
reference validation, selection and transactional creation. The [Portfolio
handlers](server/api/portfolio/) supply the `portfolio` reference type and
the `portfolios` collection. The separate [POST /api/portfolio](server/api/portfolio/index.post.ts)
creates the first Portfolio, its reference and missing participation together.
The exact AppUser reference authorises Portfolio reads and [edits](entities/Portfolio/server/update.ts). Readers ignore
historical roles and legacy `owner_id` and `identity` fields.

[usePortfolio().read(id)](entities/Portfolio/composables/usePortfolio.ts) reads one Portfolio.
`update(id, changes)` returns the saved Portfolio with its ID.
[usePortfolioWorkspace](entities/Portfolio/composables/usePortfolioWorkspace.ts)
binds Detail to the first matching reference. [Granite](../../../projects/granite/granite-app/nuxt.config.ts)
owns routes and branding. The [entrance](../../../projects/granite/granite-app/app/pages/workspace/index.vue)
supports [initial creation and editing](../../../docs/concepts/workspace.md#workspace-creation).

After building Granite, run the [isolated test](../../../tests/portfolio.test.js)
from the repository root with the Auth and Firestore emulators.

```sh
firebase emulators:exec --config firebase.test.json --only auth,firestore --project demo-fireux-granite 'node --test tests/portfolio.test.js'
```

`usePortfolio().read()` lists only referenced portfolios. `create()` accepts no fields
and can establish the first reference. The [isolated Entity test](../../../tests/entities.test.js)
uses named creation and clean deletion without provisioning a Workspace.
Deletion remains disabled outside that test.
