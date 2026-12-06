# FireUX native Core development checkpoint

## Standalone catalogue and Tenant Workspace pilots

[Michel](../../projects/fireux/tenant/README.md) uses native Core and Product
layers while retaining its existing `fireux-tenant` App ID. Its intended role
is Standalone. The shared catalogue scopes public records to that App, as it
does for Holzworm. Michel's historical setup and join pages are outside native
route discovery. Verify their deployed consumers, the live App role and
database binding, catalogue data and release tooling before any cutover.

The [Bären preview](../../projects/misebox/baeren-ringgenberg/native/README.md)
uses Core, Kitchen and Workspace with trusted private Kitchen designation.
Misebox continues to list the signed-in User's owned Kitchens. Bären reads
only the designated Kitchen and only for its verified owner. An invalid
designation fails closed. Bären Kitchen creation is disabled. The historical
Bären site and App-bound management records retain their existing shape.
Production staff access and public route migration still require review.

Disposable emulator verification covered Michel and Holzworm catalogue
isolation, App identity and SSR, and Bären versus Misebox Kitchen scope,
non-owner rejection, disabled Tenant creation and invalid designation.
These fixtures do not establish production bindings or production access.

## App projection and AppUser authorization

App detail and collection project usable optional text, media and links
without failing on malformed optional metadata. Unrecognized and private
fields remain excluded. Document identity, active status, scope, role rules
and pagination are preserved. AppUser self-read and join share the same
deployment binding for scoped Apps and unscoped standalone Apps.

Blank, Holzworm and Misebox passed Nuxt preparation, type checks, builds
and local production-build SSR against emulators. The eight Nitro response
types remained equivalent, and production builds refused join requests.
Disposable Firestore and Auth tests passed for optional metadata filtering,
pagination, scope, scoped and unscoped membership reads and joins, and
missing, invalid and legacy memberships. The Misebox browser test verified
session persistence and cancellation of both protected reads during
sign-out, with no first-account data restored after switching accounts.

Remaining production compatibility work:

- Historical Misebox kitchen access rules depend on membership `created.at`.
- AppUser still accepts historical `dev` values and grants them no new
  privileges. Stored usage and any removal policy remain unverified.
- External deployed usage of the removed AppUser count endpoint remains
  unverified.

## Creation and browser authentication refinement

Core owns the optional Firebase Auth session and the shared, client-only
account experience. The Misebox page provides the session to its sibling
Auth, User and AppUser Detail components and passes a native Google provider.
Public Apps keep their existing opt-in boundary. Auth has no stored entity
model. The Misebox-specific Auth component was retired after emulator checks
passed for sign-in, persistence, protected reads and account-change cleanup.

The unused AppUser count handler and operation were retired from the reset.
Repository callers were absent. External deployed usage remains unverified,
and no deployment was changed.

A disposable Misebox browser run against Firebase emulators verified Google
sign-in, session persistence, protected reads, sign-out clearing and
cancellation, and isolation across accounts. A UserDetail trial using native
`useFetch` also passed these checks and explicit refresh, but still needed
identity-aware clearing and request guards. Both protected Detail components
retain `useAuthRead`.

Blank, Holzworm and Misebox passed Nuxt preparation, type checks and builds.
All eight retained Nitro response shapes matched the pre-change baseline.
A client bundle scan found Firebase Auth popup code only in Misebox.

## Optional historical audit metadata

The four reset Core models have no common audit stamp contract. App detail
and collection ignore historical stamps and keep them out of responses.
User provisioning and AppUser self-join omit stamps on new root profile and
membership documents in the guarded development emulator database. User
provisioning still records consent versions and server timestamps in the
private consent document within the same transaction.

The historical [Misebox production Rules](../../packages/ecosystem/fireux-misebox/src/config/firebase/firestore.production.rules)
use membership `created.at` to tie kitchen access grants to the current
membership. That release path and its persisted data are outside this change.
Production adoption of the reset join would need to account for this dependency.

Blank, Holzworm and Misebox passed Nuxt preparation, type checking and builds.
A disposable Misebox run against loopback Firestore and Auth emulators passed
SSR, App detail and collection with missing or malformed stamps, projection
privacy, peer scope, provisioning, private consent timestamps, repeat join
and the ordinary member count denial. This did not exercise production Rules.

## Core model and operation alignment

The local baseline `7658f52e4` established server-owned document models for
App, Ecosystem, User and AppUser, with optional browser authentication and
entity-specific Detail and DetailCard components. The current server layout
groups files directly under each entity. The model describes persisted data,
and `read.ts` owns acquisition, validation and projection. App detail and
collection share those rules in the same file. User provisioning and AppUser
joining live in their entity's `create.ts` and keep their existing function
names and routes. Nitro handlers remain in `server/api/` and shared server
infrastructure stays in `server/utils/`.

Blank, Holzworm and Misebox passed Nuxt preparation, type checking and
production builds after flattening. All nine Nitro handlers and their
inferred response shapes match the pre-move baseline in each App. Source
comparison confirmed that the flattening changed only paths and imports.
The emulator checks above were run before flattening.

AppUser self-read and join now share the public App binding checks. Both are
self-only. A new membership requires a User profile, and join still runs
only in the guarded development provisioning database.

The historical Misebox profile and App join controls are recoverable from
`587bad7c9:projects/misebox/misebox-app/app/components/MiseboxAuth.client.vue`
with `git show`. The current reset provides
[UserCreate](https://github.com/fireuxlabs/fireux-mono/blob/001aac66d7102909fbe553aa683de63ba486cf31/packages/core/fireux-core/app/components/User/Create.vue)
and [AppUserCreate](https://github.com/fireuxlabs/fireux-mono/blob/001aac66d7102909fbe553aa683de63ba486cf31/packages/core/fireux-core/app/components/AppUser/Create.vue)
through their owning Detail components. Misebox supplies its Terms and Privacy
URLs. Both Detail components display the returned entity after an explicit
POST. Join sends no body and reports the existing User-profile prerequisite
without another User read.

The protected reads preserve HTTP statuses. Confirmed absence carries
`USER_PROFILE_NOT_FOUND` or `APP_MEMBERSHIP_NOT_FOUND` and a server-computed
`creationAvailable` flag. An unavailable App has no missing-membership reason.
The existing POST guard and operation still enforce creation authority.
Core exposes `useAuth` and `provideAuth`, `useAuthRead` and `useDataSource`.
The data source hook remains development diagnostics.

Disposable Auth and Firestore emulators verified both flows in Misebox.
Checks covered signed-out and existing profiles and memberships, distinct
missing and unavailable states, the User-profile prerequisite, private consent
evidence, duplicate submissions, immediate card updates without another GET,
and cancellation across account changes. Blank, Holzworm and Misebox passed
Nuxt preparation, type checking and production builds. Each production build
rendered its configured App against the emulator, reported creation unavailable
and rejected authenticated User and AppUser POSTs. Release verification still
requires confirming the legal URLs and obtaining approval to enable production
writes.

## Predictable Core API routes

The [Core API handlers](../../packages/core/fireux-core/server/api/) use
singular kebab-case entity namespaces and a final responsibility segment:

| Method | Route | Entity selection |
| --- | --- | --- |
| GET | `/api/app/detail` | Trusted configured App |
| GET | `/api/app/collection` | Configured Ecosystem scope, with existing pagination |
| GET | `/api/app/{id}/detail` | Supplied App ID within the configured Ecosystem scope |
| GET | `/api/ecosystem/detail` | Trusted configured Ecosystem |
| GET | `/api/user/detail` | Verified Firebase caller |
| POST | `/api/user/create` | Verified Firebase caller |
| GET | `/api/app-user/detail` | Verified Firebase caller and trusted configured App |
| POST | `/api/app-user/create` | Verified Firebase caller and trusted configured App |

The handlers retain their validation, status codes, read scope and write
guards. The reset consumers use the new paths directly. The Holzworm layout and
App Detail retain their shared fetch key. Public diagnostics and Misebox
inspection use the existing keys.

Blank, Holzworm and Misebox passed Nuxt preparation, type checking and
production builds. The generated Nitro declarations contain all eight
handler-inferred contracts. Disposable emulators verified all eight routes in
each production preview, including SSR, hydration without duplicate reads,
pagination, scope and authenticated POST rejection. Misebox development browser
checks verified successful User creation and joining, cancellation, account
isolation and direct rendering of returned entities.

The old paths are retired in the reset checkout. The historical Ecosystem
extension and Werkbox still refer to `/api/apps` and pre-reset Core imports.
Those consumers remain outside the reset. External usage of the retired paths
is unverified. Any release adopting the reset must check downstream
compatibility before switching consumers.

## Core UX polish

App Detail leads with stored branding, text and imagery. App Collection
uses public names and descriptions. Ecosystem Detail uses a single card and
identifies the parent ecosystem. Auth presents the account and the
consuming App's sign-in action. User creation groups consent and explains
handle requirements. AppUser displays membership with readable role and
plan labels. Detail components show loading, unavailable and error feedback
when applicable, and show the returned record after creation.

Blank, Holzworm and Misebox retain their own composition and themes. The
collection is optional and was reviewed in a disposable Misebox fixture.
The presentation pass preserves server operations, API contracts, Auth
ownership and the documented production release gates.

Blank, Holzworm and Misebox passed Nuxt preparation, type checking and builds.
Disposable browser checks covered the three landings in desktop and mobile
light and dark modes, plus the Misebox Collection, account, profile form and
joined state. The browser regression exercised consent, duplicate submission,
creation without another read, account-change cancellation, collection empty
state and the public App retry. Each local production build rejected both
creation routes.

## Verified repository state

- Repository `fireuxlabs/fireux-mono`, branch `codex/app-architecture-reset`,
  durable worktree `/Users/danielwatson/Developer/FireUX/FireUX-Mono/fireux-app-architecture-reset`.
- The public self-acquisition slice started from clean documentation
  checkpoint `03e4152b9`. The preceding implementation commit `6f8358709`
  added stored AppUser role authorization for membership reporting.
- The implementation and its verification are recorded below. The earlier
  runtime evidence is kept separately.
- Misebox configuration reset landed at `de247d1c5`. `a33671560` established
  the shared Core spine, `0d602225c` removed the historical Core runtime and
  module, and `1ce1d5981` added native Firebase Auth configuration.
- Historical `main` calls `defineFireuxEcosystem`, which delegates to
  `defineFireuxApp`. In the reset, neither builder nor the historical
  Ecosystem, Kitchens, Jobs, Chefs, Ingredients or Workspace integration is
  present in Misebox's config, direct dependencies or active Core layer.
  The former Misebox Workspace, Menu Express, docs and pricing surfaces were
  removed from the App in that reset and are recoverable in Git. Historical
  packages and Apps remain elsewhere in the workspace. For example,
  [fireux-app assembly](../../packages/extensions/fireux-app/src/config.ts)
  and [Misebox Ecosystem composition](../../packages/ecosystem/fireux-misebox/src/module.ts)
  still import retired Core paths. Downstream migration is outstanding.

## Active packages and configuration

Versions and ranges below are direct manifest declarations.

| Owner | Active integration |
| --- | --- |
| Misebox | `@nuxt/ui` 4.12.0, Nuxt 4.6.1, Vue 3.5.43, Vue Router 5.4.0, Tailwind 4.3.3, Firebase JS 11.10.0 for Auth, Firebase Admin ^12.7.0, h3 ^1.15.4, `fireux-core` workspace link. |
| Blank | `@nuxt/ui` 4.13.1, Nuxt 4.7.0, Vue 3.5.46, Vue Router 5.5.1, Tailwind 4.3.5, Firebase Admin 12.7.0, h3 1.15.11, local Core link, separate lockfile and TypeScript tooling. |
| Core | Direct dependencies: Firebase Admin ^12.7.0 and h3 ^1.15.4. Nuxt, Nuxt UI and Vue are peers. Current package export: `./layer`. |

Both Apps use native `extends: ['fireux-core/layer']` and register
`@nuxt/ui`. The Core layer registers no Nuxt modules. Both Apps retain
their own root, stylesheet entry, page, and TypeScript configuration. Blank
is excluded from the root pnpm workspace and has its own lockfile. This audit
verified the active reset spine of Core and its two Apps. The
[workspace manifest](../../pnpm-workspace.yaml) still includes historical
package and project lanes.

| Environment input | Responsibility |
| --- | --- |
| `NUXT_FIREBASE_PROJECT_ID`, `NUXT_FIREBASE_DATABASE_ID` | Private server Firebase target. No client-selected database. |
| `NUXT_FIREBASE_EMULATOR_PROJECT_ID`, `FIRESTORE_EMULATOR_HOST`, `FIREBASE_AUTH_EMULATOR_HOST` | Expected demo project and loopback emulator locations. Protected emulator reads and writes require the matching Auth emulator. |
| `NUXT_FIREBASE_LIVE_READS` | Explicit local Nuxt dev opt-in for live Firebase Admin reads. |
| `NUXT_FIREBASE_DEVELOPMENT_DATABASE` | Marks a target for the non-production indicator. It is not write authority. |
| `GOOGLE_APPLICATION_CREDENTIALS` | Optional native ADC credential-file location. Existing local ADC also works. |
| `NUXT_FIREUX_ECOSYSTEM_ID`, `NUXT_PUBLIC_FIREUX_APP_ID` | Private trusted Ecosystem scope and public running App identity. |
| `NUXT_PUBLIC_FIREBASE_AUTH_API_KEY`, `NUXT_PUBLIC_FIREBASE_AUTH_AUTH_DOMAIN`, `NUXT_PUBLIC_FIREBASE_AUTH_PROJECT_ID`, `NUXT_PUBLIC_FIREBASE_AUTH_EMULATOR_URL` | Misebox browser Auth configuration and optional development emulator. Never put Admin credentials in public runtime config. |

### Configuration and acquisition in source

- [Blank Nuxt config](../../projects/fireux/fireux-blank/nuxt.config.ts) and
  [Misebox Nuxt config](../../projects/misebox/misebox-app/nuxt.config.ts) own
  App IDs, private Ecosystem scopes and native assembly. Misebox declares
  the browser Auth runtime keys. [Blank defaults](https://github.com/fireuxlabs/fireux-mono/blob/39f40c6af/projects/fireux/fireux-blank/env.defaults)
  and [Misebox defaults](https://github.com/fireuxlabs/fireux-mono/blob/50c3a7216/projects/misebox/misebox-app/env.defaults)
  supply the expected demo projects and Misebox's public browser registration.
  Package scripts use native Nuxt dotenv flags. Optional local `.env` values
  override tracked defaults, and process environment takes precedence.
  [Core layer defaults](../../packages/core/fireux-core/nuxt.config.ts)
  retain the runtime keys and fail-closed values.
- [Core Firebase Admin](../../packages/core/fireux-core/server/utils/firebase-admin.ts)
  validates private project and database settings, reuses a named Admin App
  and selects the configured database. It accepts a matching demo project with
  a loopback emulator, or a live project in Nuxt development with ADC and
  explicit opt-in. The [server Auth guard](../../packages/core/fireux-core/server/utils/require-firebase-user.ts)
  verifies bearer tokens against that Admin App with revocation checks.
  The [Misebox page](../../projects/misebox/misebox-app/app/pages/index.vue)
  supplies Google to Core's [Auth Detail](../../packages/core/fireux-core/app/components/Auth/Detail.client.vue)
  and shares the browser Firebase session with User and AppUser Detail.
- [App Detail](https://github.com/fireuxlabs/fireux-mono/blob/915e4be1bd7577d556f2e024d8e7d4294af1b1f5/packages/core/fireux-core/app/components/App/Detail.vue)
  owns the keyed SSR fetch of [the running App](../../packages/core/fireux-core/server/api/app/detail.get.ts).
  The deployment App ID and private Firebase target select an exact record.
  Blank and Misebox render the page heading and card from that one result.
  Misebox's [development inspector](../../projects/misebox/misebox-app/app/dev/AppJsonInspection.vue)
  reuses the same payload. Both pages compose Ecosystem discovery only when
  their acquired App has membership. Collection and Ecosystem Detail continue
  to acquire their own resources.

## Earlier runtime verification

Route names in this section are the pre-migration names used by those checks.

| Foundation | Current implementation and evidence |
| --- | --- |
| App and Ecosystem | Live Misebox homepage and all three public GETs returned 200 during handover. `/api/apps/:id`, `/api/apps` and `/api/ecosystem` use explicit public projections. The singular Ecosystem endpoint uses server-configured scope. |
| Firebase Admin | Local Misebox Nuxt dev uses ADC and named database `misebox-78f9c/misebox`. Loopback emulators remain separate. Production builds disable the live path. |
| Authentication | Real Google sign-in, same UID after refresh and sign-out verified in Chrome at the Auth checkpoint. Avatar fell back. Firefox Developer Edition had a restart interstitial. No new browser login was performed for this handover. |
| User | Protected `GET /api/users/me` uses verified UID and allows existing unstamped Users. Live profile display and sign-out clearing were verified. Absence returns 404. |
| Provisioning | `POST /api/users/me` is guarded to the dedicated emulator target and requires explicit current Terms and Privacy acknowledgement. Emulator HTTP checks verified private consent evidence and the atomic handle reservation. |
| AppUser and Join | `GET /api/app-users/me` reads the configured App and verified User relationship. `POST /api/app-users/me/join` is emulator-only and explicit. First membership is `user/free`. Existing membership is preserved. |
| Historical server authority | The now-retired `GET /api/app-users/count` admitted stored `admin` and `dev` roles. The emulator verified denial for a paid ordinary member and after role removal with the same token. The operation does not grant domain access. |

[Live Misebox](http://localhost:3001/) returned 200 for the homepage and public
reads. Signed-out User, AppUser and count reads returned 401. The previous
configuration pass verified typechecking, local production build and 503 on both
live write routes. [Blank](http://localhost:3015/) reads
`demo-fireux-blank/spine-http`. [Development Misebox](http://127.0.0.1:18397/)
uses `demo-misebox/user-provisioning`. Earlier checks recorded 404 from the
Ecosystem endpoint on both emulator targets because the fixture was absent.
Blank's homepage composes App Detail and Collection only.

Firefox verification of the new forms, fresh frozen installation, deployed
Firebase Admin connectivity, and downstream migration are outstanding. The
previous frozen-install attempt could not reach npm for pnpm's registry policy
check. Protected server actions still require operation-specific scope and
authority. There is no verified deployment path or general domain permission
policy. The handover did not alter services, Rules, records or deployment.

## Public self-acquisition

`GET /api/app/detail` uses the configured kebab-case App ID and the existing
Firebase connection to read exactly `apps/{appId}`. It ignores caller
selectors. A configured private Ecosystem scope must match stored
membership. If scope is empty, only the exact active standalone record
with an absent `ecosystem_id` qualifies. The stored contract still requires
membership for global and tenant Apps. Empty and null stored membership
are invalid. Missing or invalid deployment identity fails closed. Invalid,
inactive, missing and scope-mismatched records use the existing unavailable
state. The successful API response retains `Cache-Control: no-store`.

The [peer detail route](../../packages/core/fireux-core/server/api/app/%5Bid%5D/detail.get.ts),
[collection](../../packages/core/fireux-core/server/api/app/collection.get.ts)
and protected identity and membership operations retain their existing
checks. The collection may still return self before the grid filters it.
That pagination policy, additional metadata consumers, and all deployment
work are outside this slice.

## Self-acquisition verification

- Nuxt type checking and production builds passed for Blank and Misebox.
- Isolated Firestore emulator checks proved exact configured identity,
  named database selection, ignored caller selectors, one exact self read
  per initial SSR render, no-store on successful self responses, and a name
  update reflected on a fresh request. Standalone with and without
  membership passed. Missing, inactive, malformed, and scope-mismatched
  records failed closed, and private fields stayed out of the API and SSR.
  Scoped peer reads stayed bounded and peer reads without scope failed closed.
- Signed-out Chrome checks at 390 px and 1440 px confirmed SSR and hydration
  agreement, zero client acquisition requests, and one working development
  Copy Debug JSON button in Misebox using the same self payload.
- Isolated Auth emulator regression checks passed for protected User and
  AppUser reads, stored-role membership count authorization, User
  provisioning, first join, repeat join, and production write guards.

Live deployment, fresh frozen installation, Firefox form verification, and
downstream migration remain outstanding. All fixture changes were confined
to disposable emulator data. No live records were inspected or changed.

## Package-root Core layer

The [Core package root](../../packages/core/fireux-core/README.md) is the
native layer root. Its configuration and the three sibling trees moved
together. The `fireux-core/layer` entry and other public import names still
resolve through the [package manifest](../../packages/core/fireux-core/package.json).

All 34 relocated files match their previous contents byte for byte. The
packed Core contains 36 files and all six export targets. Nuxt Kit resolves
the unpacked package through `fireux-core/layer`. Blank, Misebox and
Holzworm passed frozen installation, Nuxt preparation, type checking and
production builds. Each generated six Core components and the same nine
typed Core API handlers. Their browser bundles contained no Firebase Admin
or server connection code.

Their standard dev and preview commands passed local emulator-backed SSR,
self-acquisition, Ecosystem reads, bounded peer pagination and projection
checks. Chrome hydrated each preview without a duplicate browser self read.
Misebox development passed the Google-provider Auth emulator popup, UID
restoration and sign-out, and the API checks passed protected User
provisioning, AppUser join and the role-gated count. All three previews
rejected the development-only writes. These checks used disposable
emulators. Live deployment and historical release tooling remain unverified
for this relocation.

## Native App configuration verification

Both Apps resolved their installed Nuxt configuration, passed type checking
and built successfully. Native dotenv loading preserved the order of
process environment, optional local `.env`, then tracked `env.defaults`.
The launcher's actual App dev commands and both preview commands resolved
their expected demo targets without an additional local file.

Isolated Firestore and Auth emulator checks repeated signed-out SSR, the
shared heading and Detail result, one exact self read, hydration without
duplicate browser reads, standalone acquisition with and without membership,
bounded peer access, and protected User and AppUser operations. Chrome
exercised Misebox's Google-provider emulator popup, restored the same
emulator UID after refresh, and cleared it on sign-out. Both production
builds rejected the local live-read opt-in and development-only write routes.
This pass used no real Google account or live Firestore data.

## Blank frozen installation

Blank is an independent pnpm workspace and has its own exact-version build
script policy. esbuild prepares and validates its platform binary, and
vue-demi selects its Vue 3 adapter. protobufjs's warning-only lifecycle script
is explicitly disallowed. The locked dependency graph stays the same.
Blank passed frozen installation, its standard pnpm dev and preview commands,
type checking and production build. The isolated dev and preview servers
rendered the configured App name in the SSR heading and Detail.

## Holzworm native migration pilot

[Holzworm](../../projects/fireux/holzworm/README.md) is the first existing
standalone App to adopt the native layer. It explicitly declares `holzworm`
and the private `fireux` deployment scope. The deployment supplies the named
`holzworm` database through the environment. The historical source records
these identifiers and the standalone classification. Disposable fixtures
proved the combination locally. Live App identity, membership and binding
remain unverified, including the legacy Firebase release scripts.

The App retains its catalogue, landing layout, product images, theme and
informational enquiry section. The layout uses one native SSR `/api/app/detail`
result for the name in navigation and the document title. The product
heading remains local. An unavailable App record leaves the catalogue
accessible with a generic home label. Native Nuxt and Nuxt UI handle the
root and error page. Historical product literature remains in the App
README. No shared capability or data migration was required.

Frozen install, native Nuxt preparation, type checking and production build
passed. Preview verified exact named database selection, one self document
read, public field filtering, bounded peer scope and safe fallback.
Chrome at 390 px and 1440 px verified hydration without duplicate App reads,
catalogue imagery and filters, product details, and hash navigation to
enquiry guidance. The enquiry section has no form or submission action.


## Package export cleanup

Core reserves package exports for cross-package contracts and uses native
Nuxt and Nitro discovery within the layer. The platform package library
derives Core's row from its own dependency manifest. Its redundant Core
manifest import and the Core metadata export were removed. A focused
before-and-after check verified the rows and Core selection. The historical
Docs example retained the Detail card subpath at that checkpoint because
its host failed to resolve `fireux-ecosystem/config` before component discovery.

That packed Core contained 36 files and five resolving exports. Blank,
Misebox and Holzworm passed frozen installs, Nuxt type generation, type
checks, production builds, and disposable emulator preview checks for
SSR, hydration, public projections and existing route guards.


## Core directory ownership

Core exposes only `fireux-core/layer`. It keeps native component and route
discovery paths and puts entity operations and models under their owners.
The stored Ecosystem model is `server/ecosystem/ecosystem.model.ts`. The
Vue view infers its public data from the Ecosystem API response.
Misebox uses a native shared import for the existing consent constant.
The historical Docs example now uses `AppDetailCard` through native
discovery. Its host still has the earlier configuration blocker. The
historical Ecosystem, Workspace, and platform App type and server imports
need separate migration.

Packed Core contains 36 files. Blank, Misebox, and Holzworm passed frozen
installation, type generation, type checking, and production builds.
All three retained the same six Core components and nine Core API handlers.
Disposable emulator dev and preview checks passed for SSR, hydration,
public projection, bounded peers, and production write guards. Misebox
passed the browser consent and join flows with the new shared import.

## App and Ecosystem alignment

App and Ecosystem persistence models live under their server entity owners
and share the existing stamp convention. The models describe document fields.
Both public identities come from the Firestore snapshot ID. Public App self,
peer detail, and collection responses omit audit stamps, including the former
creation App ID. Nitro infers the projections and preserves the App role and
membership relationship. The App card declares its display props locally.

Blank and Misebox keep the Core App Detail composition. Holzworm keeps its
layout-level call to the same self route and its catalogue fallback.
Ecosystem presentation remains optional. Peer scope, collection pagination,
and self filtering retain their behavior. The earlier emulator fixture
uses unstamped Ecosystem records, so stamp enforcement remains unchanged.
Live stamp coverage remains unverified.

Nuxt preparation, type checking, production builds, and route inference probes
passed in Blank, Holzworm, and Misebox. Disposable emulator dev and preview
checks passed for configured self-acquisition, fresh metadata on request,
public field filtering, optional Ecosystem reads, and bounded peer paging.
Chrome previews hydrated without a duplicate browser self request. An unscoped
Blank fixture proved that standalone self-acquisition works while peer and
Ecosystem endpoints remain unavailable without scope. No live records were
inspected or changed.
