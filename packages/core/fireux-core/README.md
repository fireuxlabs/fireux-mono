<!-- packages/core/fireux-core/README.md -->
# fireux-core

Core is the native Nuxt layer for FireUX’s App, Ecosystem, User, and AppUser
capabilities. It owns the Firebase Admin connection, public App and Ecosystem
reads, protected User and AppUser operations, and reusable Vue views.

Consuming Apps own Nuxt assembly, page composition, and styling. Deployment
configuration supplies Firebase targets and credentials. App, Ecosystem, and
extension owners define their product behavior and domain authorization.
Core provides an opt-in Firebase browser session and account experience.
Apps supply browser Firebase configuration, choose the Auth provider and
compose the account experience where needed.

See the [FireUX canon](../../../docs/concepts/fireux.md) for project-wide
principles. This README documents the implemented native layer.

## Default layout component

[`LayoutsDefault`](app/components/Layouts/Default/index.vue) provides the
native Nuxt UI header, main content slot and footer. Apps can compose it
explicitly. Core leaves Nuxt fallback layout selection to the App.

[`AppWordmark`](entities/App/components/Wordmark.vue) renders the running App's
published wordmark in the active colour mode, with the App name as fallback.
It shares Core's App Detail acquisition. Consuming layouts supply the link
and placement. When the App name is unavailable, the component uses the
optional `fallbackName` or displays Home.

## Native App configuration

Extend the [package’s Nuxt layer](package.json) at `fireux-core/layer` and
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

## Firestore foundation

Entity owners acquire a native Firestore instance from
[`useDatabaseClient()`](app/composables/useDatabaseClient.ts) in browser
setup or [`useDatabaseServer(event)`](server/utils/firebase-admin.ts) in
Nitro. The SDK supplies references, snapshots, transactions and CRUD.
Use `addDoc` / `collection.add` for generated IDs, `getDoc` / `ref.get` to
read, `updateDoc` / `ref.update` to update, and `deleteDoc` / `ref.delete`
to delete. For a chosen ID, Admin supports `ref.create`. A browser
chosen-ID create must establish its create-only behavior through the
entity's Rules and write pattern. Entity owners also define paths, data
validation, and any collection query.

The browser binding is opt-in. Configure `runtimeConfig.public.firebaseClient`
or its `NUXT_PUBLIC_FIREBASE_CLIENT_*` overrides:

| Key | Value |
| --- | --- |
| `environment` | `emulator` in Nuxt development, or `live` for a real project. |
| `projectId`, `apiKey` | Explicit Firebase browser project and API key. Use a `demo-*` project for the emulator. |
| `databaseId` | An explicit named database ID or `(default)`. |
| `appId`, `authDomain` | Firebase browser App options for the selected deployment and Auth provider. |
| `firestoreEmulatorHost` | Loopback `127.0.0.1:<port>` in emulator mode. Leave empty in live mode. |
| `emulatorUrl` | Optional loopback `http://127.0.0.1:<port>` Auth emulator URL. Required when using Auth in emulator mode. Leave empty in live mode. |

Firestore can initialize before Auth. Call `provideAuth()` without arguments
to opt the account session into the same Firebase App. The two-argument
`provideAuth(options, name)` form continues to supply existing Apps' Auth
configuration. Pass client document and query references directly to VueFire.
Scope each protected binding and its rendered record to the current account
and entity identity. Direct browser access requires Rules that permit the
operation and the full document visibility it entails.

The new Admin contract currently requires the explicitly configured demo
emulator with the private target above. Nitro can use that same loopback target
in a local production build for server verification. The browser emulator
binding and the existing provisioning writes require Nuxt development.
Protected callers use named Nitro
handlers that verify the caller and enforce domain policy before using
Admin. Existing Nitro reads continue through `getRuntimeFirebase(event)`
with their current live-read gate. See the
[disposable Core proof](../../../tools/ide/fixtures/core-firestore/README.md)
for exercised behavior.

## Directory ownership

Organize by **runtime → entity → responsibility** and keep framework entry
points in their native locations. See the [runtime ownership map](../../../docs/concepts/runtime-filesystem.md).

| Runtime | Ownership and discovery |
| --- | --- |
| `app/` | Vue presentation and acquisition. The layer registers `App/`, `AppUser/`, `Ecosystem/`, `Item/` and `User/` directories where they need discovery. Shared components and composables retain native locations. |
| `server/` | Group code by entity and use filenames to identify responsibility. `<entity>.model.ts` defines persisted data, `read.ts` acquires, validates and projects it, and `create.ts` owns entity creation where supported. Nitro discovers HTTP handlers in `api/`. Shared server infrastructure lives in `utils/`. |
| `shared/` | Group runtime-neutral contracts under their entity and import them explicitly. Examples are the Item model and User creation consent. |

Use relative imports for Core implementation files. In an extending App, use
discovered components by name or import them from `#components`. Import
shared values explicitly and consume server behavior through typed HTTP routes.
The Project layer imports the reusable Ecosystem response projection through
`fireux-core/server/ecosystem-response`.

## Shared styling

The [Core CSS entry point](app/assets/styles/main.css) is registered by the
Nuxt layer. It loads opt-in visual classes such as `title`, `photo` and
`detail-overview` in the `components` cascade layer. Use atoms for visual roles such as typography and photography,
molecules for combinations of primitives, and organisms for larger layouts.
Add styles as components demonstrate a need for them.

Core owns shared visual classes. Extensions own domain styling, Apps own
branding and page containment, and components keep unique styles local.
Use Nuxt UI theme tokens and primitives for their existing responsibilities.

## Current capabilities

The shared [Item contract](entities/Item/shared/item.ts) defines the data used by Core's
Item presentations and is available from `fireux-core/item`.
The required `image` string
is empty when an Item has no image. Core provides Pill, Card and
[Detail](entities/Item/components/Detail.vue) presentations. Detail accepts a
default slot for additional content and preserves the image area with a neutral
icon when the image is empty. [Price formatting](app/utils/format-price.ts)
is shared across record types.
Item price validation accepts nonnegative amounts with up to two decimals.
[Currency membership](shared/utils/is-currency.ts) is available through
`fireux-core/currency`. Kitchen, KitchenItem and Product use it to check
supported currency codes.
Extensions define their own Item kinds and own acquisition, storage,
authorization and specialized terms. Currency belongs to the commercial context.

### App Entity reference

App is the first native Entity reference. Its first slice covers reads.
Core owns the [stored model](entities/App/server/app.model.ts), [trusted operations](entities/App/server/read.ts),
and App presentation. The consuming application owns routes, layouts, and
composition. The Firestore document ID gives the App its identity. Nitro
validates the deployment scope and projects active App records, including
permitted public links and media.

[`useApp()`](entities/App/composables/useApp.ts) is the Vue entry point.

| Call | Responsibility |
| --- | --- |
| `useApp()` | Acquire the configured App once per Nuxt SSR context. Detail, Wordmark, and the Holzworm landing layout reuse the hydrated result. |
| `useApp({ id })` | Acquire one App within the configured Ecosystem. The ID can be reactive. Each selected ID has its own Nuxt data key. |
| `useApp({ collection: true })` | Return the native Nuxt read and the next-page action for all active Apps within scope, including the running App when in scope. |

`AppDetail` handles acquisition states and renders the prop-driven
`AppDetailCard`. `AppWordmark` renders branding. The existing `AppCollection`
component presents **Other apps in this ecosystem** and excludes the running
App in that view. Core retains the [Nitro routes](server/api/app/), the
development data-source diagnostics, and the current Firebase target gate.
App writes require an agreed operator experience and authority.

### Ecosystem Entity

[`useEcosystem()`](entities/Ecosystem/composables/useEcosystem.ts) shares the
configured public Ecosystem read through native Nuxt SSR and hydration.
The [Nitro reader](entities/Ecosystem/server/read.ts) uses the server-owned model,
derives identity from the Firestore document ID, and serves only the
configured active record. Ecosystem Detail passes the result to its
prop-driven Detail card.

The [protected Project collection](../../extensions/fireux-projects/README.md)
checks Project ownership and includes active and inactive linked Ecosystems.
It shares Core's [Ecosystem projection](entities/Ecosystem/server/to-response.ts).

### Auth, User and AppUser

An App can call `provideAuth` in a common parent and render
`AuthDetail`, `UserDetail` and `AppUserDetail` as siblings. Core owns browser
Auth readiness, authenticated identity, sign-in
and sign-out. Protected reads acquire ID tokens directly from the Firebase user. The client-only [Auth Detail](app/components/Auth/Detail.client.vue)
presents the account and actions using the consuming App's sign-in label and
native Firebase `AuthProvider`. Auth is a capability and has no persisted entity model.
Both Detail components read through protected Nitro endpoints after sign-in.
AppUser self-read and join use the verified caller and the configured App.
They require the same active App and deployment scope as public App
acquisition. An unscoped standalone App can support membership without an
Ecosystem. Their cards own entity presentation and render when data is available.

User and AppUser have server-owned persistence models. Operations validate
stored data and Nitro infers responses from their projections. Core reads
ignore historical audit stamps. User provisioning and AppUser joining create
profile and membership documents without audit stamps. User provisioning
still records consent versions and server timestamps in a private document.
The required versions are shared with the browser.

[`useUser()`](entities/User/composables/useUser.ts) owns authenticated self-read
and explicit profile creation. It uses the root Auth session and shares the
client-only profile read through Nuxt. It cancels pending creation on an
account or view change and reconciles the confirmed same-account result into
the shared read. The [provisioning transaction](entities/User/server/create.ts)
validates the input and writes the profile, unique handle reservation, and
private consent together.

[UserDetail](entities/User/components/Detail.vue) shows
[UserCreate](entities/User/components/Create.vue) after confirmed absence, when
the development provisioning target permits creation and the App supplies
the Terms and Privacy URLs. The form owns its inputs, displays consent, and
reports validation and request feedback.

[`useAppUser()`](entities/AppUser/composables/useAppUser.ts) owns self-read and
explicit joining for the signed-in account and configured App. It cancels
pending joins on account or view changes and reconciles the matching result
into the shared client-only read. [AppUserDetail](entities/AppUser/components/Detail.vue)
offers [AppUserCreate](entities/AppUser/components/Create.vue) after confirmed
absence when the development target permits joining. The command supplies
no role or subscription. The [join transaction](entities/AppUser/server/create.ts)
requires a User profile before creating a new membership with role `user`
and subscription `free`. Rejoining returns the existing membership.
Role and subscription remain separate server-controlled fields.

Each protected read reports a stable reason and creation availability in its
missing-entity response. The server reports availability for the development
provisioning target. The POST still verifies its own authority.
Pass a Nitro GET path to `useAuthRead('/api/user/detail')`. Nitro infers the
response type. Consumers under the App's root Auth session share one native
Nuxt async-data entry per endpoint. The read runs in the browser after Auth is
ready, clears and cancels on account changes, and keeps results out of the Nuxt
payload. For a dynamic endpoint, encode the ID and key the Detail component by
that ID so changing routes releases the old read.

[useAuthPatch](app/composables/useAuthPatch.ts) sends an authenticated Nitro
PATCH and cancels pending work when the account or component scope changes.
The caller supplies the endpoint and can supply a successful-write refresh
for a Nitro-acquired view. A subscribed Item view receives the write through
Firestore.
[clearAuthRead](app/composables/useAuthRead.ts) invalidates a protected read by
endpoint for its next consumer.

The [server handlers](server/api/) use singular kebab-case entity namespaces.
Use `/api/{entity}/{responsibility}` for a trusted-context operation and
`/api/{entity}/{id}/{responsibility}` where a caller can select an ID.
For example, `/api/app/detail` resolves the configured App,
`/api/app/collection` lists scoped Apps, and `/api/app/{id}/detail` selects a
scoped App. `/api/ecosystem/detail` uses the configured Ecosystem.
`/api/user/detail` and `/api/user/create` resolve the verified caller.
`/api/app-user/detail` and `/api/app-user/create` use that caller and the
trusted configured App. Use GET for reads and POST for creation.
User creation and AppUser self-join run only in Nuxt development with matching
loopback emulators and the `user-provisioning` database.

[Development checkpoint](../../../docs/handoffs/2026-11-26-native-core-checkpoint.md)
