<!-- packages/core/fireux-core/README.md -->
# fireux-core

Core is the native Nuxt layer for FireUX’s App, Ecosystem, User, and AppUser
capabilities. It owns the Firebase Admin connection, public App and Ecosystem
reads, protected User and AppUser operations, and reusable Vue views.

Consuming Apps own Nuxt assembly, page composition, and styling. Deployment
configuration supplies Firebase targets and credentials. App, Ecosystem, and
extension owners define their product behavior and domain authorization.
Core owns the shared Firebase integration and account experience. Consuming
Apps declare their deployment settings and compose the sign-in experience.

See the [FireUX canon](../../../docs/concepts/fireux.md) for project-wide
principles. This README documents the implemented native layer.

## Default layout

Core's native [`default` layout](app/layouts/default.vue) composes the
[header](app/components/Layouts/Default/Header.vue), Nuxt UI main content and
footer. Apps can select their own layout or omit it. The header links the
[local App wordmark](../../../docs/concepts/brand-assets.md#artwork-authority)
to the App home.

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

Apps using Firebase declare connection settings in `firebase.config.ts` and
wire them into native `defineNuxtConfig()`. The file exports `firebase` for
private Admin runtime settings and, when the App uses the browser SDK,
`firebaseClient` for public runtime settings. Build `firebaseClient` from
the SDK's `firebaseOptions` and the explicitly selected Firestore
`databaseId`. See [Misebox](../../../projects/misebox/misebox-app/firebase.config.ts),
[FireUX Platform](../../../projects/fireux/fireux-app/firebase.config.ts), and
[Bären Native](../../../projects/misebox/baeren-ringgenberg/native/firebase.config.ts).

The current Auth and Firestore bindings work without Firebase's web
`appId`. FireUX's `runtimeConfig.public.fireux.appId` identifies the running
FireUX App. Use native Nuxt environment overrides for values the App
declares. Admin credentials come from Application Default Credentials and
stay server-side. Hosted Admin reads require an explicit development setting.

## Firestore foundation

[`useFirestoreClient()`](app/composables/useFirestoreClient.ts) returns the
browser SDK instance for the explicitly configured database. Use `(default)`
explicitly when selecting it. The [Core client plugin](app/plugins/firebase.client.ts)
installs VueFire and Auth on one Firebase App. Pass document and query
references directly to VueFire where Security Rules authorize the operation
and the full document. Protected Nitro requests use the plugin's authenticated
fetch.

[`useFirestoreServer(event)`](server/utils/firebase.ts) returns the
Admin SDK instance for the private configured target. Protected routes verify
the caller with [`requireFirebaseUser(event)`](server/utils/firebase.ts)
and enforce domain permissions separately. The SDKs own CRUD and
transactions. The owning Entity defines paths, validation and access policy.
The consuming App declares the project and database. Core requires those
settings, and Firebase handles target validation. The Admin SDK uses
Application Default Credentials.

## Directory ownership

Core's FireUX domain spine lives in [`entities/`](entities/). App, AppUser,
Ecosystem, Item and User keep their own components, composables, shared
contracts and server operations there where needed. The native runtime spine
keeps app infrastructure in `app/`, generic shared utilities in `shared/`, and
Nitro routes and infrastructure in `server/`. See the
[runtime ownership map](../../../docs/concepts/runtime-filesystem.md).

Nuxt scans each `entities/<Owner>/components/` directory discovered by the
[layer configuration](nuxt.config.ts) and prefixes its components with the
owner name. Generic App components use native `app/components/` discovery.

## Package interface

The [package manifest](package.json) exposes `fireux-core/layer` to consuming
Apps, shared currency, price and Item utilities to domain packages, and
`fireux-core/server/ecosystem-response` to the Project server. Core owns its
Firebase browser and Admin SDKs, VueFire, and H3. Consuming Apps provide Nuxt,
Nuxt UI, and Vue as peers.

Use relative imports for Core implementation files. In an extending App, use
discovered components by name or import them from `#components`. Import
shared values explicitly and consume server behavior through typed HTTP routes.

## Shared styling

The [Core CSS entry point](app/assets/styles/main.css) is registered by the
Nuxt layer. It loads opt-in visual classes such as `title`, `photo` and
`detail-overview` in the `components` cascade layer. Use atoms for visual roles such as typography and photography,
molecules for combinations of primitives, and organisms for larger layouts.
Add styles as components demonstrate a need for them.

Core owns shared visual classes. Extensions own domain styling, Apps own
branding and page containment, and components keep unique styles local.
Use Nuxt UI theme tokens and primitives for their existing responsibilities.

[`FirePhoto`](app/components/FirePhoto.vue) displays an existing image with the
shared photography styles. Missing and failed images use the same placeholder.
The photography atom also has opt-in portrait and landscape frames for tighter
presentation crops. The editorial title modifier supplies the serif treatment
used by Kitchen Item Detail.

## Current capabilities

The shared [Item contract](entities/Item/shared/item.ts) defines the data used by Core's
Item presentations and is available from `fireux-core/item`.
The required `image` string
is empty when an Item has no image. Core provides Pill, Card and
[Detail](entities/Item/components/Detail.vue) presentations. Detail accepts a
default slot for additional content and preserves the image area with a neutral
icon when the image is empty. [Price formatting](shared/utils/format-price.ts)
is shared across record types through `fireux-core/format-price`. It uses the
native Intl locale unless the caller supplies one.
The [Pill](entities/Item/components/Pill.vue) accepts `crop` for compact
thumbnails. The [Card](entities/Item/components/Card.vue) accepts `landscape`
for a compact landscape photograph and a `metadata` slot for domain labels.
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
App in that view. The [Nitro routes](server/api/app/) use the configured Firebase target.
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

The App configures Firebase. VueFire supplies Auth readiness and identity.
The account Auth view uses native Firebase provider sign-in and sign-out
with the configured VueFire Auth instance.
[Core Auth](app/composables/useAuth.ts) exposes the Firebase User, session
readiness, UID, and an explicit `signInAnonymously()` action for configured
browsers. The consuming experience decides when to call it. The Firebase
client plugin attaches ID tokens to protected requests. Auth is a capability and has no persisted entity model.
Both Detail views consume their own Entity composable. Profile creation and
AppUser join are explicit actions that refresh the shared Detail after
success.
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

[`useUser()`](entities/User/composables/useUser.ts) acquires the authenticated
User through a client-only Nuxt request keyed by Firebase UID. Its `detail`
exposes `data`, `status`, and `error`. The data is available only when the
response ID matches the current UID. The
[provisioning transaction](entities/User/server/create.ts) owns profile
creation, handle reservation, and private consent.

[`useAppUser()`](entities/AppUser/composables/useAppUser.ts) acquires AppUser
Detail for the current Firebase UID and configured App. Its `detail` exposes
`data`, `status`, and `error`, and only exposes data matching both identities.
The [join transaction](entities/AppUser/server/create.ts) requires a User
before creating a membership with role `user` and subscription `free`.
Rejoining returns the existing membership.

Core owns the same AppUser Detail and join routes in every App. Each
membership stores `myWorkspaces`, an array of typed Entity references that
starts empty. An optional `primaryWorkspace` references one entry in that
array. Apps resolve their own Entity types through the existing Workspace and
Entity composables. References carry identity only. Entity operations still
enforce their own authorization.

Each protected read reports a stable reason and creation availability in its
missing-entity response. The POST checks its own authority independently.
Unexpected token verification failures log the Firebase operation and SDK code
on the server. The response stays generic and the diagnostic excludes tokens
and account data.
Unexpected exceptions reach Nitro's native error logger with their original
stacks.

User and AppUser use native Nuxt `useFetch()` with `$firebaseFetch`. The
reactive key includes the UID and, for AppUser, the configured App ID.
`enabled` gates acquisition until the required identity exists. Check the
returned identity before exposing data because Nuxt can temporarily retain
data across a key change. `server: false` keeps the read client-side.
`serialize: false` keeps the browser response out of Nuxt payload data.
`dedupe: 'defer'` shares pending requests for the same key. See the
[Entity operation convention](../../../docs/concepts/entities.md#entity-and-workspace-patterns).

Mutations use the authenticated fetch and start from their owning Entity.
The transport checks that VueFire and Firebase Auth agree on the account before
requesting its token, because Auth can change before VueFire publishes the new
user. It checks Firebase Auth again after token acquisition.
Domain callers cancel outdated actions and reconcile their own results.
Use Nuxt's read controls to refresh or invalidate the affected account and
endpoint.

The [server handlers](server/api/) use singular kebab-case entity namespaces.
Use `/api/{entity}/{responsibility}` for a trusted-context operation and
`/api/{entity}/{id}/{responsibility}` where a caller can select an ID.
For example, `/api/app/detail` resolves the configured App,
`/api/app/collection` lists scoped Apps, and `/api/app/{id}/detail` selects a
scoped App. `/api/ecosystem/detail` uses the configured Ecosystem.
`/api/user/detail` and `/api/user/create` resolve the verified caller.
`/api/app-user/detail` and `/api/app-user/create` use that caller and the
trusted configured App. Use GET for reads and POST for creation.
User creation and AppUser self-join require a verified non-anonymous account.

[Development checkpoint](../../../docs/handoffs/2026-11-26-native-core-checkpoint.md)
