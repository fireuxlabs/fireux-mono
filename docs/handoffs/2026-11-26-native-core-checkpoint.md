# FireUX native Core development checkpoint

## Verified repository state

- Repository `fireuxlabs/fireux-mono`, branch `codex/app-architecture-reset`,
  worktree `/private/tmp/fireux-app-architecture-reset`.
- The worktree was clean at `b16192649dac13da0679385c9dd1a2654b23864c` before
  context consolidation. The latest verified implementation is
  `6f835870954f5d5a165f13eb2bad9f3796644320`, which added stored AppUser role
  authorization for membership reporting.
- Consolidation rechecked tracked source, manifests and Git history. Runtime
  results below come from earlier verification passes. This audit ran no
  browser, emulator, live Firebase or deployment checks.
- Misebox configuration reset landed at `de247d1c5`. `a33671560` established
  the shared Core spine, `0d602225c` removed the historical Core runtime and
  and module, and `1ce1d5981` added native Firebase Auth configuration.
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
| Core | Direct dependencies: Firebase Admin ^12.7.0 and h3 ^1.15.4. Nuxt, Nuxt UI and Vue are peers. Exports: `./layer`, `./app`, `./app/detail-card`, `./server/app/read-app-document`, `./user-consent`, and `./package.json`. |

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
  App IDs, private Ecosystem scopes, demo project IDs and assembly. Misebox
  also declares public browser Auth settings. [Core layer defaults](../../packages/core/fireux-core/src/nuxt.config.ts)
  define runtime configuration keys.
- [Core Firebase Admin](../../packages/core/fireux-core/src/server/utils/firebase-admin.ts)
  validates private project and database settings, reuses a named Admin App
  and selects the configured database. It accepts a matching demo project with
  a loopback emulator, or a live project in Nuxt development with ADC and
  explicit opt-in. The [server Auth guard](../../packages/core/fireux-core/src/server/utils/require-firebase-user.ts)
  verifies bearer tokens against that Admin App with revocation checks.
  [Misebox browser Auth](../../projects/misebox/misebox-app/app/components/MiseboxAuth.client.vue)
  initializes Firebase JS on the client for Google sign-in.
- [App Detail](../../packages/core/fireux-core/src/app/components/App/Detail.vue)
  owns the current SSR fetch. It calls the same Ecosystem-scoped detail route
  as a peer App lookup using the configured App ID and keyed Nuxt data.
  Misebox's [development inspector](../../projects/misebox/misebox-app/app/dev/AppJsonInspection.vue)
  already reuses that payload. Collection and Ecosystem Detail acquire
  separate resources through their own endpoints.

## Earlier runtime verification

| Foundation | Current implementation and evidence |
| --- | --- |
| App and Ecosystem | Live Misebox homepage and all three public GETs returned 200 during handover. `/api/apps/:id`, `/api/apps` and `/api/ecosystem` use explicit public projections. The singular Ecosystem endpoint uses server-configured scope. |
| Firebase Admin | Local Misebox Nuxt dev uses ADC and named database `misebox-78f9c/misebox`. Loopback emulators remain separate. Production builds disable the live path. |
| Authentication | Real Google sign-in, same UID after refresh and sign-out verified in Chrome at the Auth checkpoint. Avatar fell back. Firefox Developer Edition had a restart interstitial. No new browser login was performed for this handover. |
| User | Protected `GET /api/users/me` uses verified UID and allows existing unstamped Users. Live profile display and sign-out clearing were verified. Absence returns 404. |
| Provisioning | `POST /api/users/me` is guarded to the dedicated emulator target and requires explicit current Terms and Privacy acknowledgement. Emulator HTTP checks verified private consent evidence and the atomic handle reservation. |
| AppUser and Join | `GET /api/app-users/me` reads the configured App and verified User relationship. `POST /api/app-users/me/join` is emulator-only and explicit. First membership is `user/free`. Existing membership is preserved. |
| Server authority | `GET /api/app-users/count` admits stored `admin` and `dev` roles. The emulator verified denial for a paid ordinary member and after role removal with the same token. The operation does not grant domain access. |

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

## Open gaps and decisions for configuration ownership

| Current overlap or mismatch | Owner and proposed change |
| --- | --- |
| Misebox homepage hardcodes `Misebox`; App Detail separately renders the stored name. | The App document owns product metadata. Keep Blank's greeting as intentional fixture copy. Use the existing acquired App record for any header, head or branding consumer that needs the same metadata. |
| The model and public reader require a nonempty `ecosystem_id` for every role. This prevents an Ecosystem-free standalone App from using the current detail path. Runtime config also requires a private Ecosystem scope. | The App document owns membership. Decide how the private deployment boundary should constrain a configured self-record read. The current config value is a trusted scope input. |
| Browser Auth project ID and private Admin project ID repeat the expected infrastructure identity in live Misebox. | Environment owns the binding. Keep the public Web Auth configuration distinct from credentials, and validate project alignment for protected operations. Auth and Admin emulator targets must still match explicitly. |
| Contact currently appears as `social_links.email`; the old builder also declared its own contact field. Brand metadata can appear in Firestore and bundled presentation. | The App document owns published contact and asset references. Build assets and trusted runtime restrictions have separate duties. There is no approved new contact field or data migration. |
| The App collection response can contain the current App again even though the grid filters it. | Treat this as collection scope and decide whether a collection DTO or self-exclusion is needed separately, with pagination evidence. |

The current [App model](../../packages/core/fireux-core/src/shared/app/app.model.ts),
[public Detail API](../../packages/core/fireux-core/src/server/api/apps/%5Bid%5D.get.ts),
and [SSR Detail section](../../packages/core/fireux-core/src/app/components/App/Detail.vue)
are the starting points. Both the current-App read and arbitrary App lookup
use the same scoped route today. Keep that peer lookup bounded. A configured
App read must validate the active record and its identity before any
authoritative relationship can be reused. Never derive credential or database
routing from an App document, query parameter or browser-provided scope.

### Proposed sequence, pending review

1. Decide the trusted deployment boundary: keep the configured Ecosystem as
   a server allowlist or explicitly define the equivalent boundary for a
   self-record read. Decide what a standalone App without an Ecosystem may
   acquire. A standalone scope must never fall through to an unscoped scan.
2. Establish one SSR self-record acquisition and reuse its stable data in the
   existing Detail and any metadata consumers. Keep closed failure states for
   absent, inactive, invalid and mismatched records.
3. Adjust model and projection only after the standalone contract is settled.
   Global and tenant Apps require Ecosystem membership; standalone Apps may
   omit it. Preserve existing stored records and use the existing public
   projection fields. Leave peer lookup, joins and admin authorization
   fail-closed when their scope cannot be established.
4. Verify both Apps, no duplicate hydration requests, mismatch and
   standalone cases, current pagination, and absence of private data.
   Verify the existing development write guards independently.

Implementation choices made during the reset include a separate Blank lockfile,
a singular configured-Ecosystem endpoint, an App-local Auth component, and a
read-only aggregate used to verify administrative authority. The singular
endpoint was subsequently accepted. The others remain bounded implementation
choices, rather than rules for every App. The next sequence is a proposal.
