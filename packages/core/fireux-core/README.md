# fireux-core

Core is the native Nuxt layer for FireUX’s App, Ecosystem, User, and AppUser
capabilities. It owns the Firebase Admin connection, public App and Ecosystem
reads, protected User and AppUser operations, and reusable Vue views.

Consuming Apps own Nuxt assembly, page composition, and styling. Deployment
configuration supplies Firebase targets and credentials. App, Ecosystem, and
extension owners define their product behavior and domain authorization.
Core provides an opt-in Firebase browser session. Apps supply browser Auth
configuration and choose where sign-in and account actions appear.

See the [FireUX canon](../../../docs/concepts/fireux.md) for project-wide
principles.

## Native App configuration

Extend `fireux-core/layer`, the sole [package export](package.json), and
register `@nuxt/ui` in the consuming App. Declare the App ID in
`runtimeConfig.public.fireux.appId`. Set `runtimeConfig.fireux.ecosystemId`
when the deployment requires a private Ecosystem scope.

```ts
export default defineNuxtConfig({
  extends: ['fireux-core/layer'],
  modules: ['@nuxt/ui'],
  runtimeConfig: {
    fireux: { ecosystemId: 'fireux' },
    public: { fireux: { appId: 'fireux-blank' } },
  },
})
```

The [Core layer config](nuxt.config.ts) declares fail-closed defaults. Set the
private Firebase target with `NUXT_FIREBASE_PROJECT_ID` and
`NUXT_FIREBASE_DATABASE_ID`. Use `(default)` explicitly for the default database.

- Emulator access requires a matching demo project in
  `NUXT_FIREBASE_EMULATOR_PROJECT_ID` and a loopback `FIRESTORE_EMULATOR_HOST`.
  Protected requests also require a loopback `FIREBASE_AUTH_EMULATOR_HOST`.
- Live reads require Nuxt development, `NUXT_FIREBASE_LIVE_READS=true`,
  Application Default Credentials, and an unset `FIRESTORE_EMULATOR_HOST`.
  `NUXT_FIREBASE_DEVELOPMENT_DATABASE` marks a live development data source.

See the [Firebase Admin connection](server/utils/firebase-admin.ts) for target
validation.

## Directory ownership

Organize by **runtime → entity → responsibility**. Native discovery directories
take precedence over entity grouping.

| Runtime | Ownership and discovery |
| --- | --- |
| `app/` | Vue presentation and acquisition. Nuxt discovers `components/<Entity>/` and top-level `composables/`. |
| `server/` | Use `<entity>/operations/` for trusted entity work and `<entity>/models/` for server-only models. Nitro discovers HTTP handlers in `api/` and server utilities in `utils/`. |
| `shared/` | Use `<entity>/models/` for models used by Vue and Nitro, and `contracts/` for cross-entity contracts. Use top-level `utils/` or `types/` for deliberately discovered shared imports. |

Use relative imports for Core implementation files. In an extending App, use
discovered components by name or import them from `#components`. Import
discovered shared values through `#imports` and consume server behavior through
typed HTTP routes. Create directories as responsibilities arise.

## Current capabilities

App and Ecosystem documents have server-owned persistence models. Their
Firestore document IDs supply their public identities. Both public reads
serve active records and use explicit projections without audit stamps.
Consume their typed responses through Nitro. The App Detail card declares its
display props locally so it can also render independently supplied data.
App and Ecosystem `Detail` components own their native `useFetch` calls and
pass the data to their respective `DetailCard` components. The
`useDataSourceDiagnostics` response hook captures the Firebase source for
development inspection.

An App can call `provideFirebaseAuthSession` in a client-only parent and
render `UserDetail` and `AppUserDetail` within that session. Both read
through protected Nitro endpoints after sign-in. Their cards own entity
presentation and render when data is available.

User and AppUser have server-owned persistence models with the common
creation and update stamps. Operations validate stored data and Nitro infers
responses from their projections. User creation consent versions are shared
between the browser and server validation.

App and Ecosystem use the same stored creation and update stamp convention.
App acquisition retains stamp validation. Ecosystem acquisition still
accepts unstamped records while compatibility with existing data is unknown.

The [server handlers](server/api/) define the route contracts and enforcement.
User creation and AppUser self-join run only in Nuxt development with matching
loopback emulators and the `user-provisioning` database.

[Development checkpoint](../../../docs/handoffs/2026-11-26-native-core-checkpoint.md)
