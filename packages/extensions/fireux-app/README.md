# fireux-app

Standard FireUX App composition. `fireux-app/config` selects Core, Blogs,
Products, AI and the native `fireux-app/layer`. The layer owns shared commercial
offers, pricing and public landing presentation (including shared motion), legal documents, and the
Operations, Solutions and Tools catalogue pages and read-only APIs.

Apps own their copy and pricing profiles. Core retains membership, subscription
access and capacity checks, account consent, neutral controls and layout shells.
Main discovery and child-App composition belong to `fireux-ecosystem`.

## Public metadata reference

The shared layer owns the retained metadata viewer. Native Core supplies
[App public projections](../../core/fireux-core/entities/App/server/read.ts). An App
owns route registration, public copy, and indexing. Confirm the consuming
App exposes a metadata route before documenting it as available.

## App assembly

[`defineFireuxApp`](src/config.ts) validates the App recipe and returns native
Nuxt configuration. [Defaults](src/defaults.ts) supply standard modules and
layers. The App declares the Ecosystem binding and adds the capabilities and
options it uses. Module options register behaviour, layer selection exposes
native surfaces, and Workspace families name the App's enabled management
areas. These are distinct from resource grants.

Keep environment inputs in the [App template](../../../templates/.env.app.template)
and App identity in the authored recipe. Core owns
[Core runtime configuration](../../core/fireux-core/README.md).
Native `app.config.ts` remains the App's presentation owner. The App owns its
Hosting target, public origin and release approval.
