# FireUX Granite

Granite serves property investors and portfolio managers. The
[native App](../../../projects/granite/granite-app/nuxt.config.ts) uses
Nuxt UI, `fireux-core/layer`, `fireux-workspace/layer` and `fireux-portfolios/layer`.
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
owns its model, acquisition and trusted operations. The Workspace entrance at
`/` and `/workspace` restores the selected Portfolio. Only a successful acquisition
with no references triggers automatic first creation. One transaction establishes
missing AppUser participation, the Portfolio and its reference. Reads never provision.
Access requires the exact `portfolio` reference on the admitted Granite AppUser.

The historical module and [Portfolio layer](src/config/app/portfolio-layer.ts)
depend on retired Properties exports. Their Compliance, Documents and Tasks
composition is outside the native App.
The App retains commercial content and [industry research](../../../projects/granite/granite-app/legacy/search-demand.ts)
under `legacy/` outside Nuxt discovery. Reassess those materials with the
Portfolio owner before reusing them. See [Workspace](../../../docs/concepts/workspace.md)
for shared responsibilities.
