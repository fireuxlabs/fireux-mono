# FireUX App

FireUX is the developer-facing reference App. It uses `fireux-core/layer`
and Nuxt UI for App, Ecosystem, Auth, User and AppUser. It adds
`fireux-projects/layer` for the [Project](../../../packages/extensions/fireux-projects/README.md)
domain. Project ownership belongs to the User. The native Project views
still require consumer alignment with the Workspace Foundation reference.
FireUX is platform-first. The public Landing and individual Project details
use Core's Default layout. Personal account content lives at `/account`.
The separate `/workspace` route opens the shared Workspace layout with
account identity in the sidebar. It acquires the first Project in AppUser
`myProjects` and renders its name in the navbar and its DetailCard in the
main panel.
The [FireUX AppUser model](entities/AppUser/server/app-user.fields.ts) stores
`myProjects` as an array of Project IDs on the existing membership document.
New memberships store an empty array. AppUser Detail requires the stored field.
See the [shared page convention](../../../docs/concepts/workspace.md#app-experiences-and-page-structure).

| Route | Composition |
| --- | --- |
| `/` | Public Landing with FireUX App and Ecosystem identity |
| `/workspace` | Shared Workspace shell |
| `/workspace/ecosystems` | Workspace Ecosystems destination |
| `/account` | Sign-in, User profile and App membership |
| `/docs/components` | Components entrance |
| `/docs/components/item` | Universal Item contract and example data |
| `/projects` | Owned Projects |
| `/projects/[id]` | Project detail with an owner-checked read |
| `/projects/[id]/ecosystems` | Workspace layout and linked Ecosystems |

## Components

The development-only Library uses the shared native Docs layout. FireUX owns
its [Item study](app/pages/docs/components/item.vue), which demonstrates
Pill, Card and Detail with generic Item data and shows how to extend Detail
through its default slot.

## Local development

Run `pnpm dev:fireux` and open [port 3000](http://127.0.0.1:3000).
[`firebase.config.ts`](firebase.config.ts) declares the FireUX browser
registration and private Firestore target. Nitro uses local Application Default
Credentials. Native Nuxt environment overrides apply to deployment settings.

Profile consent URLs can be set
with `NUXT_PUBLIC_PROFILE_CONSENT_TERMS_URL` and
`NUXT_PUBLIC_PROFILE_CONSENT_PRIVACY_URL` when provisioning is authorized.

The historical platform runtime and release configuration are recoverable
from checkpoint `001aac66d`. The active App uses the native Nuxt entry point
at this directory.
