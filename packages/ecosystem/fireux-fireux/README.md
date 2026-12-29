<!-- packages/ecosystem/fireux-fireux/README.md -->
# fireux-fireux

The [native layer](nuxt.config.ts) is `fireux-fireux/nuxt`. It extends Core
and supplies the private Ecosystem ID. [Blank](../../../projects/fireux/fireux-blank/nuxt.config.ts)
uses it without extensions.

The [FireUX App](../../../projects/fireux/fireux-app/nuxt.config.ts) selects
the Project and Workspace layers. The App opts into guest Auth.
The layer supplies the [Firebase binding](src/config/firebase/ecosystem.config.ts).

[Lifeguard Community](../../../projects/fireux/lifeguard-community/nuxt.config.ts)
uses registered sign-in through Core. Supply its Web App registration using
`NUXT_FIREBASE_APP_ID` at build time or `NUXT_PUBLIC_FIREBASE_CLIENT_APP_ID`
at runtime. The forum and programme demo uses session memory and clears
participation on sign-out or account change. It issues no credentials.

The [historical module](src/module.ts) depends on retired Core wiring.
[Projects](../../extensions/fireux-projects/README.md) owns Project operations.

[Find My SEO](../../../projects/fireux/find-my-seo-app/nuxt.config.ts) uses the
native layer for its public sector guides and comparison checklist. The preview
does not enable Jobs profiles, sign-in, a provider directory or checkout.
