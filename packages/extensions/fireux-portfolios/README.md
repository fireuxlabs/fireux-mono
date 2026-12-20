# FireUX Portfolios

The [native layer](nuxt.config.ts) supplies Granite’s investment Portfolio.
The [model](entities/Portfolio/server/portfolio.model.ts) holds a name and
description. Firestore supplies the ID.

[Core](../../core/fireux-core/README.md) owns authentication, admission
and AppUser participation. [Workspace](../fireux-workspace/README.md) owns
reference validation, selection and transactional creation. The [Portfolio
handlers](server/api/portfolio/) bind those operations to `granite-app`,
the `portfolio` reference type and the `portfolios` collection in Granite’s
named database. On entry, [POST /api/portfolio](server/api/portfolio/index.post.ts)
creates the first Portfolio, its reference and missing participation together. Historical roles grant no access.

[usePortfolio](entities/Portfolio/composables/usePortfolio.ts) acquires Collection
and Detail. [usePortfolioWorkspace](entities/Portfolio/composables/usePortfolioWorkspace.ts)
binds Detail to the first matching reference. [Granite](../../../projects/granite/granite-app/nuxt.config.ts)
owns routes and branding. The [entrance](../../../projects/granite/granite-app/app/pages/workspace/index.vue)
automatically restores or establishes the first Portfolio. The Sidebar supplies Account alongside the selected Portfolio.

After building Granite, run the [isolated test](../../../tests/portfolio.test.js)
from the repository root with the Auth and Firestore emulators.

```sh
firebase emulators:exec --config firebase.test.json --only auth,firestore --project demo-fireux-granite 'node --test tests/portfolio.test.js'
```
