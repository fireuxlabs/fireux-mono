<!-- projects/fireux/fireux-app/README.md -->
# FireUX App

FireUX is the developer-facing reference App. It uses `fireux-core`
and Nuxt UI for App admission, Auth and AppUser. It adds
`fireux-projects` for the [Project](../../../packages/extensions/fireux-projects/README.md)
domain. [Core](../../../packages/core/fireux-core/README.md#auth-and-appuser)
establishes Firebase identity even on the landing page. Open `/workspace`
to view an existing Project or `/account` to manage sign-in.
Guests can link Google there to retain the same UID and Project ownership.
Switching to a separate account does not transfer the Project.
Explicit creation at `/projects` opens the new Detail without switching
the selected Workspace.
FireUX is platform-first. The public Landing and individual Project details
use Core's Default layout. Personal account content lives at `/account`.
The [Workspace page](app/pages/workspace/index.vue) displays the selected Project.
Without participation or references, Workspace stays empty. FireUX supplies
Project navigation and its Footer within the shared dashboard.
[Core AppUser](../../../packages/core/fireux-core/entities/AppUser/shared/app-user.model.ts)
identifies the participant. [Workspace](../../../packages/extensions/fireux-workspace/server/read.ts)
validates the references held on that membership document.
See the [shared page convention](../../../docs/concepts/workspace.md#app-experiences-and-page-structure).

| Route | Composition |
| --- | --- |
| `/` | Public landing with FireUX App identity |
| `/workspace` | Project Workspace entrance |
| `/workspace/overview` | Shared AppUser Workspace references |
| `/workspace/ecosystems` | Project navigation destination, currently empty |
| `/account` | Sign-in |
| `/docs/components` | Components entrance |
| `/docs/components/item` | Universal Item contract and example data |
| `/projects` | Owned Projects and explicit creation |
| `/projects/[id]` | Project detail with an owner-checked read |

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
