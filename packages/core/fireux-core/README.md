# fireux-core

Core is a native Nuxt layer. `GET /api/app` selects the running App from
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

- [Layer entry](src/nuxt.config.ts) declares runtime configuration defaults.
- [App Detail](src/app/components/App/Detail.vue) owns one keyed Nuxt SSR
  fetch of the self endpoint. Its heading slot and Detail card use the same
  projected App. The Detail card also accepts App fields directly.
- [Shared entity contracts](src/shared/) define the canonical App and Ecosystem models and their stamps.
- [Trusted server code](src/server/) uses native Firebase Admin and returns
  explicitly selected public fields from eligible active records.
- The [package manifest](package.json) lists the supported imports and dependencies.

Consuming Apps use `extends: ['fireux-core/layer']`, install Nuxt UI, and own
their app root and page composition. They explicitly configure the public App
ID and the private Firebase target. Apps with Ecosystem membership also
configure the private Ecosystem ID. The Firebase connection supports a loopback Firestore emulator with a matching
disposable project. For local development against a verified live database,
start Nuxt on loopback with Application Default Credentials, an explicit
project and database, and `NUXT_FIREBASE_LIVE_READS=true`. Keep
`FIRESTORE_EMULATOR_HOST` unset for live reads. The live connection is disabled
in production builds. The App endpoints perform reads and return public fields.
In development, set `NUXT_FIREBASE_DEVELOPMENT_DATABASE=true` only when the
configured live target is a development database. Emulator targets are
identified automatically.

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

Blank and Misebox passed Nuxt preparation, typechecking, production builds,
and emulator-backed HTTP, SSR, hydration, and pagination checks with the
installed dependencies.

Fresh frozen installation remains outstanding. pnpm could not reach the npm
registry during its supply-chain policy check. Deployment verification and
migration of downstream consumers of the retired Core imports remain outstanding.
