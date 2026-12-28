# fireux-fireux

The [native layer](nuxt.config.ts) is `fireux-fireux/nuxt`. It extends Core
and supplies the private Ecosystem ID. [Blank](../../../projects/fireux/fireux-blank/nuxt.config.ts)
uses it without extensions.

The [FireUX App](../../../projects/fireux/fireux-app/nuxt.config.ts) selects
Projects and Workspace. The App opts into guest Auth.
The layer supplies the [Firebase binding](src/config/firebase/ecosystem.config.ts).

The [historical module](src/module.ts) and
[older layer](src/runtime/nuxt.config.ts) remain separate entrypoints.
