<!-- packages/core/fireux-core/README.md -->
# fireux-core

Core is the native Nuxt layer for Firebase connectivity, Auth, App admission
and protected AppUser operations. It also provides the shared Item contract
and reusable Vue views.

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

Workspace Apps inherit Core through [Workspace](../../extensions/fireux-workspace/nuxt.config.ts).
Other Apps extend the [package’s Nuxt layer](package.json) at `fireux-core`
directly, as in the Blank example below. Register `@nuxt/ui` in the App. Declare the App ID in
`runtimeConfig.public.fireux.appId`. Set `runtimeConfig.fireux.ecosystemId`
when the deployment requires a private Ecosystem scope.

```ts
export default defineNuxtConfig({
  extends: ['fireux-core'],
  modules: ['@nuxt/ui'],
  runtimeConfig: {
    fireux: { ecosystemId: 'fireux' },
    public: { fireux: { appId: 'fireux-blank' } },
  },
})
```

The five Workspace Apps import `ecosystemConfig` from their owning package's
`./ecosystem` export in `firebase.config.ts`. The Ecosystem owns its admission
ID, project, named database, browser API key and Auth domain. The App passes
`ecosystemId` and the private `firebase` target to Nuxt. It explicitly selects
the public `firebaseClient` settings and adds its own Web App registration
from `NUXT_FIREBASE_APP_ID` when available at configuration time. A missing
project disables the browser client. See [Misebox](../../../projects/misebox/misebox-app/firebase.config.ts)
and [FireUX Platform](../../../projects/fireux/fireux-app/firebase.config.ts).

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
and the full document. For authenticated Nitro reads, [useFirebaseFetch](app/composables/useFirebaseFetch.ts)
uses the plugin's transport on the client, skips payload serialization and shares
pending requests by default. Callers own reactive keys, eligibility and result checks.
Use `$firebaseFetch` for explicit mutations and `useFetch` for public reads.

[`useFirestoreServer(event)`](server/utils/firebase.ts) returns the
Admin SDK instance for the private configured target. Protected routes verify
the caller with [`requireFirebaseUser(event)`](server/utils/firebase.ts)
and enforce domain permissions separately. The SDKs own CRUD and
transactions. The owning Entity defines paths, validation and access policy.
The consuming App declares the project and database. Core requires those
settings, and Firebase handles target validation. The Admin SDK uses
Application Default Credentials.

## Directory ownership

Core's FireUX domain spine lives in [`entities/`](entities/). App, AppUser
and Item keep their own components, composables, shared
contracts and server operations there where needed. The native runtime spine
keeps app infrastructure in `app/`, generic shared utilities in `shared/`, and
Nitro routes and infrastructure in `server/`. See the
[runtime ownership map](../../../docs/concepts/runtime-filesystem.md).

Nuxt scans each `entities/<Owner>/components/` directory discovered by the
[layer configuration](nuxt.config.ts) and prefixes its components with the
owner name. Generic App components use native `app/components/` discovery.

## Package interface

The [package manifest](package.json) exposes `fireux-core` to consuming
Apps and shared currency, price and Item utilities to domain packages. Core owns its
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
presentation crops.

The opt-in [Workspace styles](app/assets/styles/organisms/workspace.css)
set the content measure, heading hierarchy and spacing for actions and forms.
The dashboard panel supplies the page padding. Components adapt to the width
remaining beside the sidebar and use native Nuxt UI controls.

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

[`requireActiveApp(event, transaction?)`](entities/App/server/read.ts) reads
the App selected by `runtimeConfig.public.fireux.appId`, checks its active
status, role and Ecosystem binding, and returns the admitted document
reference. Server callers can supply an existing Firestore transaction.

[AppWordmark](app/components/App/Wordmark.vue) uses bundled artwork and the
name declared in `app/app.config.ts`.

### Auth and AppUser

On each configured browser startup, the [Firebase client](app/plugins/firebase.client.ts)
waits for Firebase Auth to restore its session. If no user exists, it signs in
anonymously once, including on public pages and in Apps without Workspace.
Signing out leaves the session signed out until another sign-in or a fresh startup.
Identity alone creates no AppUser or Workspace Entity.

[Core Auth](app/composables/useAuth.ts) exposes only VueFire’s reactive `user`.
`undefined` means restoring or unavailable, `null` means signed out, and a
Firebase User supplies the UID and anonymous status.

The App supplies the provider and product wording. [Account](app/components/Auth/Detail.client.vue)
links anonymous users, refreshes VueFire after an in-place identity change
and requests a fresh token. A credential conflict leaves the
guest active. Switching requires a separate warning and confirmation and
does not transfer ownership.

The [UserPill](app/components/User/Pill.client.vue) links directly to `/account`
and displays the current identity or Sign in, independently of Workspace.
Account owns authentication, registered sign-out and the native Light, Dark
and System appearance preferences.

[`AppUser`](entities/AppUser/shared/app-user.model.ts) is Core’s shared
identity for participation in an App. A trusted document at
`apps/{appId}/users/{uid}` establishes participation in an admitted App.
Both model fields, `appId` and `uid`, come from the document path. Core
does not duplicate them in Firestore.

The [server reader](entities/AppUser/server/read.ts) returns the snapshot
or `undefined`. Keep snapshots server-side. Extensions own their fields.
Workspace owns the meaning and validation of `myWorkspaces`.

The [creation operation](entities/AppUser/server/create.ts) takes an authorised
transaction, its admitted App, a verified UID and trusted initial fields.
[Workspace](../../extensions/fireux-workspace/server/create.ts) reads membership
in that transaction and calls Core for a missing participant only when the
creation command permits it. Existing participants retain all independently owned fields.
Authentication and reads never establish participation.

Unexpected token verification failures log the Firebase operation and SDK
code without tokens or account data. Unexpected exceptions reach Nitro's
native error logger.

[Development checkpoint](../../../docs/roadmaps/fireux-priorities.md#current-checkpoint)
