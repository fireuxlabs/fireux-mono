<!-- packages/core/fireux-core/README.md -->
# fireux-core

Core is the native Nuxt layer for FireUX’s App, Ecosystem, Auth, and AppUser
capabilities. It owns the Firebase Admin connection, App admission, public Ecosystem
reads, protected AppUser operations, and reusable Vue views.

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
Ecosystem and Item keep their own components, composables, shared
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

### App admission

The App ID comes from `runtimeConfig.public.fireux.appId`. AppUser verifies
the caller and uses the [App admission check](entities/App/server/read.ts)
to validate the configured App record's status, role and Ecosystem binding.
The App record is read inside the membership creation transaction.

[AppWordmark](app/components/App/Wordmark.vue) uses bundled artwork and the
name declared in `app/app.config.ts`.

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

### Auth and AppUser

Firebase Auth establishes the UID. VueFire supplies reactive session readiness
and identity. [Core Auth](app/composables/useAuth.ts) exposes
`signInAnonymously()` to experiences that need a session when none exists.
The consuming App chooses how to present sign-in.

[`useAppUser()`](entities/AppUser/composables/useAppUser.ts) acquires membership
for the verified UID and configured App. When the membership read reports that
the membership is missing, the composable uses the existing authenticated
creation command. The [transaction](entities/AppUser/server/create.ts) checks
the App’s active deployment binding and creates one ordinary membership with
an empty `myWorkspaces` array. Existing memberships are reused. Account and
App IDs scope the request and its published result.

`myWorkspaces` is the stored AppUser contract. It contains typed entity
references. Workspace acquires from that array and creates a Kitchen when
the array is empty. Domain operations enforce resource authorization
independently. Existing User profiles and consent records remain stored.

Unexpected token verification failures log the Firebase operation and SDK
code without tokens or account data. Unexpected exceptions reach Nitro's
native error logger.

The [server handlers](server/api/) use singular kebab-case entity namespaces.
Use `/api/{entity}/{responsibility}` for a trusted-context operation and
`/api/{entity}/{id}/{responsibility}` where a caller can select an ID.
`/api/ecosystem/detail` uses the configured Ecosystem.
`/api/app-user/detail` and `/api/app-user/create` use that caller and the
trusted configured App. Use GET for reads and POST for creation.
AppUser uses the verified Firebase UID, including an anonymous UID.

[Development checkpoint](../../../docs/handoffs/2026-11-26-native-core-checkpoint.md)
