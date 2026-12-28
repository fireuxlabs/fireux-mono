<!-- packages/core/fireux-core/README.md -->
# fireux-core

Core is the native Nuxt layer for Firebase connectivity, Auth, App admission
and protected AppUser operations.

Consuming Apps own Nuxt assembly, page composition, and styling. Deployment
configuration supplies Firebase targets and credentials. App, Ecosystem, and
extension owners define their product behavior and domain authorization.
Core owns the shared Firebase integration and the [Account page](app/pages/account.vue).
Native Apps inherit `/account`, including those without Workspace.

See the [FireUX canon](../../../docs/concepts/fireux.md) for project-wide
principles. This README documents the implemented native layer.

## Default layout

Core's native [`default` layout](app/layouts/default.vue) composes the
[header](app/components/Layouts/Default/Header.vue), Nuxt UI main content and
footer. Apps can select their own layout or omit it. The header links the
[local App wordmark](../../../docs/concepts/brand-assets.md#artwork-authority)
to the App home. Its [UserPill](app/components/User/Pill.client.vue) provides
an account link once browser Auth has resolved. The
[Workspace layout](../../extensions/fireux-workspace/app/layouts/workspace.vue)
places the same link in its sidebar footer.

## Native App configuration

[Blank](../../../projects/fireux/fireux-blank/nuxt.config.ts) extends
[its Ecosystem](../../ecosystem/fireux-fireux/nuxt.config.ts), which extends
Core and supplies `runtimeConfig.fireux.ecosystemId`. Select optional layers
before the Ecosystem when they need higher priority. Workspace is optional.

Core registers Nuxt UI and loads [common CSS](app/assets/styles/main.css).
Nuxt DevTools are off by default. An App can enable them with
`devtools: { enabled: true }` in its Nuxt configuration.
The default [Application root](app/app.vue) composes UApp, NuxtLayout and
NuxtPage. An App may provide its own root without losing those styles.
Keep the App's framework dependencies, ID, pages and branding in the App.

```ts
export default defineNuxtConfig({
  extends: ['fireux-fireux/nuxt'],
  runtimeConfig: {
    firebase: { projectId: '', databaseId: '' },
    public: { fireux: { appId: 'fireux-blank' } },
  },
})
```

The Ecosystem layer supplies the Firebase project, named database, browser
API key and Auth domain in private `runtimeConfig.firebase`. Apps explicitly
opt into browser Auth with `runtimeConfig.public.firebaseClient`. The
[server plugin](server/plugins/firebase.ts) copies only the project ID, browser
API key and Auth domain from the request's resolved Firebase settings.
The database ID and Admin credentials stay server-side.

[Misebox](../../../projects/misebox/misebox-app/nuxt.config.ts) and
[FireUX Platform](../../../projects/fireux/fireux-app/nuxt.config.ts) enable
guest startup with `anonymous: true`. Every browser Firebase client requires
a valid Firebase Web App ID. Supply `NUXT_FIREBASE_APP_ID` when Nuxt loads
the config or set `NUXT_PUBLIC_FIREBASE_CLIENT_APP_ID` on the running server.
The runtime value takes precedence. Core validates the resolved ID before
initializing the browser SDK.
`NUXT_FIREBASE_PROJECT_ID`, `NUXT_FIREBASE_API_KEY` and
`NUXT_FIREBASE_AUTH_DOMAIN` must target the same project.
`NUXT_FIREBASE_DATABASE_ID` selects the server database.
`runtimeConfig.public.fireux.appId` identifies the FireUX Application.
Omitting `firebaseClient` leaves browser Auth off. A configured client
requires a project and browser API key. Core has no development switch
for hosted Admin reads. Local servers can reach the configured project
using Application Default Credentials. For isolated checks, use a disposable
demo project and verify loopback emulator endpoints before SDK startup, as
in the [Misebox test](../../../tests/misebox.test.js).

## Firestore foundation

The [Core client plugin](app/plugins/firebase.client.ts) installs VueFire and
Auth on one Firebase App. Pass document and query
references directly to VueFire where Security Rules authorize the operation
and the full document. For authenticated Nitro reads, [useFirebaseFetch](app/composables/useFirebaseFetch.ts)
uses the plugin's transport on the client, skips payload serialization and shares
pending requests by default. Core cancels requests and clears authenticated
reads on account changes. Automatic and string keys include account identity.
Reactive keys keep their exact names for direct Nuxt cache access. Keep the
UID and resource scope in those keys. Callers own resource eligibility,
result checks and commercial reconciliation. Cancellation cannot undo a
committed write.
Use `$firebaseFetch` for explicit authenticated requests to local `/api/`
routes. It accepts GET, POST and PATCH with a body and cancellation signal
where needed. Core owns the credentials, headers and redirect policy.
Use `useFetch` for public reads.

[`useFirestoreServer(event)`](server/utils/firebase.ts) returns the
Admin SDK instance for the private configured target. Protected routes verify
the caller with [`requireFirebaseUser(event)`](server/utils/firebase.ts)
and enforce domain permissions separately. The SDKs own CRUD and
transactions. The owning Entity defines paths, validation and access policy.
The Ecosystem supplies the project and database. Core requires those
settings, and Firebase handles target validation. The Admin SDK uses
Application Default Credentials.

## Directory ownership

Core keeps App admission and AppUser participation in [entities/](entities/).
Nuxt discovers components in `app/components/`. Core keeps application
infrastructure in `app/`, generic shared utilities in `shared/`, and
Nitro routes and infrastructure in `server/`. See the
[runtime ownership map](../../../docs/concepts/runtime-filesystem.md).

## Package interface

The [package manifest](package.json) exposes `fireux-core` to consuming
Apps and shared currency and price utilities to domain packages. Core declares
Nuxt UI, Tailwind CSS, the Firebase browser and Admin SDKs, VueFire and H3
as direct dependencies. Its host peers are Nuxt and Vue.

Use relative imports for Core implementation files. In an extending App, use
discovered components by name or import them from `#components`. Import
shared values explicitly and consume server behavior through typed HTTP routes.

## Shared styling

The [Core CSS entry point](app/assets/styles/main.css) supplies shared visual
styles through the Nuxt layer.

Core owns shared visual classes. Extensions own domain styling, Apps own
branding and page containment, and components keep unique styles local.
Use Nuxt UI theme tokens and primitives for their existing responsibilities.

[`FirePhoto`](app/components/FirePhoto.vue) displays an existing image with the
shared photography styles. Missing and failed images use the same placeholder.

## Current capabilities

[Price formatting](shared/utils/format-price.ts) is available through
`fireux-core/format-price`. It uses the native Intl locale unless the caller
supplies one. Kitchen and Product use [currency validation](shared/utils/is-currency.ts)
through `fireux-core/currency`.

### App admission

[`requireActiveApp(event, transaction?)`](entities/App/server/read.ts) reads
the App selected by `runtimeConfig.public.fireux.appId`, checks its active
status, role and Ecosystem binding, and returns the admitted document
reference. Server callers can supply an existing Firestore transaction.

[AppWordmark](app/components/App/Wordmark.vue) uses bundled artwork and the
name declared in `app/app.config.ts`.

### Auth and AppUser

On each configured browser startup, the [Firebase client](app/plugins/firebase.client.ts)
waits for Firebase Auth to restore its session. When the App opts into guest
startup and no user exists, it signs in anonymously once, including on public pages.
Signing out leaves the session signed out until another sign-in or a fresh startup.
Identity alone creates no AppUser or Workspace Entity.

[Core Auth](app/composables/useAuth.ts) exposes VueFire’s reactive `user` and the
Firebase Auth instance when available.
`undefined` means restoring or unavailable, `null` means signed out, and a
Firebase User supplies the UID and anonymous status.

[Auth](app/components/Auth.client.vue) links anonymous users to Google,
refreshes VueFire after an in-place identity change
and requests a fresh token. A credential conflict leaves the
guest active. Switching requires a separate warning and confirmation and
does not transfer ownership.

The [UserPill](app/components/User/Pill.client.vue) links directly to `/account`
and displays the current identity or Sign in. It stays hidden when browser Auth
is unavailable or still restoring the session.
[Account](app/pages/account.vue) renders Auth for sign-in and registered
sign-out when browser Firebase is configured. Development adds
[Account previews](app/components/AccountInspection.client.vue) for inspecting
presentation states. Preview selection does not change Firebase identity.

A trusted AppUser document at `apps/{appId}/users/{uid}` establishes participation
in an admitted App. The App ID and UID come from the document path.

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
