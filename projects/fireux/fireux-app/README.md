<!-- projects/fireux/fireux-app/README.md -->
# FireUX App

FireUX is the developer-facing reference App. It uses `fireux-core`
and Nuxt UI for App admission, Auth and AppUser. It adds
`fireux-projects` for the [Project](../../../packages/extensions/fireux-projects/README.md)
domain. [Core](../../../packages/core/fireux-core/README.md#auth-and-appuser)
establishes Firebase identity even on the landing page. Open `/workspace`
to view an existing Project or `/account` to manage sign-in.
Guests can link Google there to retain the same UID and Project access.
Switching to a separate account does not transfer the Project.
Explicit creation at `/projects` opens the new Detail without switching
the selected Workspace.
FireUX is platform-first. The public Landing and individual Project details
use Core's Default layout. Personal account content lives at `/account`.
The [Workspace page](app/pages/workspace/index.vue) displays the selected Project.
With no references, eligible users can create their first Project here. Workspace renders
the Project identity and Core UserPill in the shared dashboard Footer.
[Core AppUser](../../../packages/core/fireux-core/README.md#auth-and-appuser)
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
| `/projects` | Referenced Projects and explicit creation |
| `/projects/[id]` | Project detail with an exact Workspace reference check |

## Components

The development-only Library uses the shared native Docs layout.

## Local development

Run `pnpm dev:fireux` and open [port 3000](http://127.0.0.1:3000).
[`nuxt.config.ts`](nuxt.config.ts) enables guest Auth and supplies the Web
registration. The FireUX layer supplies the Firestore target. Nitro uses local Application Default
Credentials. Native Nuxt environment overrides apply to deployment settings.

Profile consent URLs can be set
with `NUXT_PUBLIC_PROFILE_CONSENT_TERMS_URL` and
`NUXT_PUBLIC_PROFILE_CONSENT_PRIVACY_URL` when provisioning is authorized.

The historical platform runtime and release configuration are recoverable
from checkpoint `001aac66d`. The active App uses the native Nuxt entry point
at this directory.
