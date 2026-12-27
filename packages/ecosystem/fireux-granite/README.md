<!-- packages/ecosystem/fireux-granite/README.md -->
# FireUX Granite

Granite serves property investors and portfolio managers. The
[native App](../../../projects/granite/granite-app/nuxt.config.ts) uses
Nuxt UI and extends `fireux-portfolios` followed by `fireux-workspace`.
The [Granite layer](nuxt.config.ts) follows Workspace and inherits `fireux-core`.
Its App ID is `granite-app` and its
Ecosystem ID is `granite`. The [App Firebase settings](../../../projects/granite/granite-app/firebase.config.ts)
use this package's [binding](src/config/firebase/ecosystem.config.ts)
for Firebase project `granite-ecosystem` and named database `granite`.

Run `pnpm dev:granite` from the repository root. Verify Nuxt preparation,
typecheck, build and navigation between `/`, `/account`, `/workspace` and
`/workspace/overview` on port 3007. Check direct reload, guest and registered
accounts, selection and isolation on desktop and mobile. Use the
[isolated test](../../../tests/portfolio.test.js) for provisioning and access.

## Domain boundary

The independent [Portfolio extension](../../extensions/fireux-portfolios/README.md)
uses the shared Workspace model and owns acquisition and trusted operations.
The Workspace entrance at
`/` and `/workspace` supports initial Portfolio creation and editing the selected Portfolio.
Access requires the exact `portfolio` reference on the admitted Granite AppUser.

The deferred [Portfolio layer](src/config/app/portfolio-layer.ts) retains
Compliance, Documents and Tasks outside the native App. Their historical
Portfolio scope and authority contracts have retired. Review access before
enabling those operations.
The App retains commercial content and [industry research](../../../projects/granite/granite-app/legacy/search-demand.ts)
under `legacy/` outside Nuxt discovery. Reassess those materials with the
Portfolio owner before reusing them. See [Workspace](../../../docs/concepts/workspace.md)
for shared responsibilities.
