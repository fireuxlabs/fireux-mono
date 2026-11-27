# fireux-core

Core is a native Nuxt layer rooted at this package. Its `nuxt.config.ts`,
`app/`, `server/`, and `shared/` use Nuxt's default discovery. Apps extend
the configuration through the `fireux-core/layer` package export.

`GET /api/app` selects the running App from
server runtime config and performs an exact `apps/{appId}` read. A caller
cannot select another ID or Firebase target. The record must be active and
valid. A configured private Ecosystem scope must match the stored
`ecosystem_id`. With no scope, the exact record must be standalone with the
membership field absent. Peer detail and collection still require private
Ecosystem scope.

The layer also provides Ecosystem Detail. `GET /api/ecosystem` reads the consuming
App’s configured Ecosystem from the same Firebase connection as its App
records. The server supplies the Ecosystem ID. A future
`GET /api/ecosystems/:id` would be a caller-selected entity lookup, like
`GET /api/apps/:id`, and would need its own lookup and scope requirements.

- [Layer entry](nuxt.config.ts) declares runtime configuration defaults.
- [App Detail](app/components/App/Detail.vue) owns one keyed Nuxt SSR
  fetch of the self endpoint. Its heading slot and Detail card use the same
  projected App. The Detail card also accepts App fields directly.
- [Shared entity contracts](shared/) define the canonical App and Ecosystem models and their stamps.
- [Trusted server code](server/) uses native Firebase Admin and returns
  explicitly selected public fields from eligible active records.
- The [package manifest](package.json) lists the supported imports and dependencies.
  Nuxt and Nitro discover the layer's conventional directories directly.
  Explicit exports serve cross-package contracts. The Detail card subpath
  still serves the historical Docs example pending verification in its host.

## Native App configuration

An App uses native `defineNuxtConfig` for assembly regardless of role.
It explicitly extends `fireux-core/layer`, registers `@nuxt/ui`, includes its
CSS entry, and declares `runtimeConfig.public.fireux.appId`. A deployment
with Ecosystem membership supplies its trusted private
`runtimeConfig.fireux.ecosystemId`. The consuming App owns its root and page
composition. See [Blank](../../../projects/fireux/fireux-blank/nuxt.config.ts)
[Misebox](../../../projects/misebox/misebox-app/nuxt.config.ts) and
[Holzworm](../../../projects/fireux/holzworm/nuxt.config.ts).

The Core layer declares its runtime keys and fail-closed defaults. Supply
connection values through Nuxt's environment overrides:

| Environment input | Use |
| --- | --- |
| `NUXT_FIREBASE_PROJECT_ID`, `NUXT_FIREBASE_DATABASE_ID` | Private Admin target. Use `(default)` explicitly for the default database. |
| `NUXT_FIREBASE_EMULATOR_PROJECT_ID`, `FIRESTORE_EMULATOR_HOST` | Expected disposable demo project and loopback Firestore emulator. The configured project must match the expected demo project. |
| `FIREBASE_AUTH_EMULATOR_HOST` | Matching loopback Auth emulator for protected emulator operations. |
| `NUXT_FIREBASE_LIVE_READS`, Application Default Credentials | Explicit opt-in for local Nuxt development against a verified live database. Leave `FIRESTORE_EMULATOR_HOST` unset. Production builds disable this live path. |
| `NUXT_FIREBASE_DEVELOPMENT_DATABASE` | Development data indicator for a configured live development target. Emulator targets are marked automatically. |
| `NUXT_PUBLIC_FIREBASE_AUTH_API_KEY`, `NUXT_PUBLIC_FIREBASE_AUTH_AUTH_DOMAIN`, `NUXT_PUBLIC_FIREBASE_AUTH_PROJECT_ID` | Misebox browser Firebase Web SDK settings. Admin credentials stay private. |
| `NUXT_PUBLIC_FIREBASE_AUTH_EMULATOR_URL` | Misebox browser Auth emulator URL for a matching local demo setup. |

Blank, Misebox and Holzworm package scripts load their App-owned `env.defaults`
through native Nuxt dotenv flags. Those tracked files contain the expected
demo project and, for Misebox, its public Firebase Web SDK registration.
An optional untracked App `.env` overrides those defaults. The process
environment takes precedence over both. FireUX Launcher invokes the same
App `dev` commands. The defaults alone select neither an Admin database nor
an emulator host. A deployed Nitro process receives its own environment
from its host.

## Current User

`GET /api/users/me` verifies a Firebase ID token from the Authorization header,
including revocation, and reads `users/{uid}` from the configured database using
the verified UID. It returns only the root User identity fields, with a distinct
404 for a missing record. Responses are private and uncached. When using the
Firestore emulator, the route also requires a loopback Firebase Auth emulator
for the same demo project.

## User creation

`POST /api/users/me` is available in Nuxt development with the loopback
Firestore and Auth emulators on the same demo project and the named
`user-provisioning` database. It uses the verified Firebase UID. The request
must carry the current Terms and Privacy versions selected by the person.
A Firestore transaction creates `users/{uid}`, reserves the handle in
`user_handles/{handle}`, and records both document versions and separate
server timestamps in `users/{uid}/private/consent`. A conflicting handle
or existing profile leaves all three documents untouched.

## Current App membership

`GET /api/app-users/me` verifies the Firebase ID token and uses the
server-configured App ID to read `apps/{appId}/users/{uid}`. It returns the
stored role and subscription for that membership. An absent membership returns
404. Authentication and User provisioning create no AppUser record. This read
grants no permissions.

`POST /api/app-users/me/join` is an explicit self-join available only on the
provisioning emulator database. The server verifies the caller, requires an
existing User for first-time membership, and checks that the configured App is
active in its configured Ecosystem. A transaction creates only the membership
with role `user` and subscription `free`. An existing membership is returned
unchanged. No domain access is assigned.

## App administration

`GET /api/app-users/count` reads the aggregate membership count for the
configured active App in its configured Ecosystem. The server verifies the
Firebase ID token and reads the caller’s stored AppUser role. Only `admin`
and `dev` can read the count. Subscription is independent of this check.
Role verification and counting use the same read-only transaction. The
response contains no individual membership records and establishes no domain
authority.

## Verification

Blank, Misebox and Holzworm passed frozen installation, Nuxt preparation,
type checking and production builds after the layer relocation. The
[development checkpoint](../../../docs/handoffs/2026-11-26-native-core-checkpoint.md#package-root-core-layer)
records package, route and runtime verification. Live deployment verification
and migration of downstream consumers of retired Core imports remain open.
