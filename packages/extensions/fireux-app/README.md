<!-- packages/extensions/fireux-app/README.md -->
# fireux-app

Historical App builder. Its [configuration](src/config.ts) imports retired
Core modules. See [native App configuration](../../../docs/concepts/app-config.md)
for current development.

The original `fireux-app/config` recipe selected Core, Blogs,
Products, AI and the native `fireux-app/layer`. The layer owns shared commercial
offers, pricing and public landing presentation (including shared motion), legal documents, and the
Operations, Solutions and Tools catalogue pages and read-only APIs.

Apps own their copy and pricing profiles. For current Core responsibilities
see [Core](../../core/fireux-core/README.md).
Main discovery and child-App composition belong to `fireux-ecosystem`.

## Historical App assembly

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
