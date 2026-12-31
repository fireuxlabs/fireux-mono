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
The [App](app/pages/apps/index.vue) and [Project](app/pages/projects/index.vue)
collections show names and descriptions without signing in when
[configured collection reads](../../../packages/core/fireux-core/README.md#collection-and-detail-reads)
are enabled. The [Core App reader](../../../packages/core/fireux-core/entities/App/server/read.ts) projects only the
document ID, name and description from `apps`. Listing a record grants no
access to it and does not change [Core App admission](../../../packages/core/fireux-core/README.md#app-admission).
FireUX is platform-first. The public Landing and individual Project details
use Core's Default layout. Personal account content lives at `/account`.
The [Workspace page](app/pages/workspace/index.vue) displays the selected Project.
With the isolated Firebase emulators, it supports explicit first Project creation
and edits to the selected name and description. Hosted access remains read-only.
Workspace shows the selected Project in the sidebar footer and Core UserPill
in the top bar.
[Core AppUser](../../../packages/core/fireux-core/README.md#auth-and-appuser)
identifies the participant and validates the references that
[Workspace](../../../packages/extensions/fireux-workspace/server/read.ts) returns.
See the [shared page convention](../../../docs/concepts/workspace.md#app-experiences-and-page-structure).

| Route | Composition |
| --- | --- |
| `/` | Public landing with FireUX App identity |
| `/daniel-watson` | [Public creator profile](app/pages/daniel-watson.vue) and [CV downloads](public/cv/) |
| `/workspace` | Project Workspace entrance |
| `/workspace/overview` | Shared AppUser Workspace references |
| [`/workspace/identity`](app/pages/workspace/identity.vue) | Selected Project name and description, with initials or a [private logo](../../../packages/extensions/fireux-workspace/README.md#private-logos) |
| `/workspace/ecosystems` | Project navigation destination, currently empty |
| `/account` | Sign-in |
| `/docs/components` | Components entrance |
| `/apps` | Local App collection |
| [`/users`](app/pages/users/index.vue) | Local User grid with opaque labels |
| `/projects` | Local Project collection |
| `/projects/[id]` | Local Project Detail |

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
