# FireUX App

FireUX is the developer-facing reference App. It uses `fireux-core/layer`
and Nuxt UI for App, Ecosystem, Auth, User and AppUser. It adds
`fireux-projects/layer` for the [Project](../../../packages/extensions/fireux-projects/README.md)
collection, creation and detail. Project ownership belongs to the User.
The Project pages select the named Workspace layout directly. The URL
supplies the exact Project ID and records a candidate for Resume in the
signed-in account's tab. The App layout uses `useProjectWorkspace(id)`
and shares the protected `useProject({ id })` record with Project Detail.
The linked Ecosystems page opens that Workspace capability. The App owns
navigation and the shared Workspace panel displays the Project name.

FireUX is platform-first. Its root page selects the named `default` layout
through page metadata. FireUX registers the
[`default` adapter](app/layouts/default.vue) using Core's `LayoutsDefault`.
See the [shared page convention](../../../docs/concepts/workspace.md#app-experiences-and-page-structure).

| Route | Composition |
| --- | --- |
| `/` | App and Ecosystem identity, account, User profile and App membership |
| `/docs/components` | Components entrance |
| `/docs/components/item` | Universal Item contract and example data |
| `/projects` | Owned Projects |
| `/projects/[id]` | Workspace overview with owner-checked Project detail |
| `/projects/[id]/ecosystems` | Read-only list of Ecosystems explicitly linked to the owned Project |

## Components

The development-only Library uses the shared FireUX Docs layout. FireUX owns
its [Item study](app/pages/docs/components/item.vue), which demonstrates
Pill, Card and Detail with generic Item data and shows how to extend Detail
through its default slot.

## Local development

Run `pnpm dev:fireux` and open [port 3000](http://127.0.0.1:3000).
[`firebase.config.ts`](firebase.config.ts) declares the FireUX browser
registration and private Firestore target. For authorized hosted inspection,
set `NUXT_FIREBASE_LIVE_READS=true` and use local Application Default
Credentials. Leave the Firebase emulator host variables unset. Native
Nuxt environment overrides apply to the configured deployment settings.

User and Project provisioning remain gated. Profile consent URLs can be set
with `NUXT_PUBLIC_PROFILE_CONSENT_TERMS_URL` and
`NUXT_PUBLIC_PROFILE_CONSENT_PRIVACY_URL` when provisioning is authorized.

The historical platform runtime and release configuration are recoverable
from checkpoint `001aac66d`. The active App uses the native Nuxt entry point
at this directory.
