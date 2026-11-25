# fireux-core

Core is a native Nuxt layer. It provides public App Detail and
Ecosystem-scoped App Collection through two GET endpoints.

- [Layer entry](src/nuxt.config.ts) declares runtime configuration defaults.
- [App components](src/app/components/App/) acquire records through Nuxt
  and present them with Nuxt UI. The Detail card also accepts acquired App fields.
- [Shared entity contracts](src/shared/) define the canonical App model and stamps.
- [Trusted server code](src/server/) uses native Firebase Admin and returns
  explicitly selected public fields from active records in the configured Ecosystem.
- The [package manifest](package.json) lists the supported imports and dependencies.

Consuming Apps use `extends: ['fireux-core/layer']`, install Nuxt UI, and own
their app root and page composition. They explicitly configure the public App
ID, the private Ecosystem ID, and the private Firebase target. The
Firebase connection supports a loopback Firestore emulator with a matching
disposable project. For local development against a verified live database,
start Nuxt on loopback with Application Default Credentials, an explicit
project and database, and `NUXT_FIREBASE_LIVE_READS=true`. Keep
`FIRESTORE_EMULATOR_HOST` unset for live reads. The live connection is disabled
in production builds. The App endpoints perform reads and return public fields.
In development, set `NUXT_FIREBASE_DEVELOPMENT_DATABASE=true` only when the
configured live target is a development database. Emulator targets are
identified automatically.

## Verification

Blank and Misebox passed Nuxt preparation, typechecking, production builds,
and emulator-backed HTTP, SSR, hydration, and pagination checks with the
installed dependencies.

Fresh frozen installation remains outstanding. pnpm could not reach the npm
registry during its supply-chain policy check. Deployment verification and
migration of downstream consumers of the retired Core imports remain outstanding.
