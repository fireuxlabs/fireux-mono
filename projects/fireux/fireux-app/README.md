<!-- projects/fireux/fireux-app/README.md -->
# FireUX App

The [home page](app/pages/index.vue) renders the [Workspace index](app/components/Workspace/Index.vue)
without starting a guest session or loading Customer or Enquiry records.
Workspace opens the selected [Project](../../../packages/extensions/fireux-projects/README.md)
at `/workspace`. Existing [Business](../../../packages/extensions/fireux-businesses/README.md)
URLs remain available under `/workspace/business`. The two families use the same
Customer and Enquiry screens with separate child collections.
Each type restores its own validated selection. The [App identity adapter](app/composables/useWorkspaceIdentity.ts)
uses only the active type’s record. [Core](../../../packages/core/fireux-core/README.md#auth-and-appuser)
establishes Firebase identity. Use `/account` to link a guest without changing
the UID. Switching accounts never transfers Workspace references.
The [App](app/pages/apps/index.vue) and [Project](app/pages/projects/index.vue)
collections show names and descriptions without signing in when
[configured collection reads](../../../packages/core/fireux-core/README.md#collection-and-detail-reads)
are enabled. The [Core App reader](../../../packages/core/fireux-core/entities/App/server/read.ts) projects only the
document ID, name and description from `apps`. Listing a record grants no
access to it and does not change [Core App admission](../../../packages/core/fireux-core/README.md#app-admission).
The public Landing uses the Workspace layout with Project navigation.
Getting started and individual Project details use Core's Default layout.
Personal account content lives at `/account`.
Opening [the Project Workspace](app/pages/workspace/index.vue) or Identity starts a guest
session if necessary. The first entry creates “My Project”
only after a successful participation read finds no Project reference.
Business keeps its isolated creation form. Customers, Enquiries and Tasks use
authenticated child operations with transactional AppUser checks. Overview links to
Business only when the current AppUser has a Business reference.
Workspace shows the selected record in the sidebar footer and Core UserPill
in the top bar.
[Core AppUser](../../../packages/core/fireux-core/README.md#auth-and-appuser)
identifies the participant and validates the references that
[Workspace](../../../packages/extensions/fireux-workspace/server/read.ts) returns.
See the [shared page convention](../../../docs/concepts/workspace.md#app-experiences-and-page-structure).

| Route | Composition |
| --- | --- |
| `/` | Public landing with FireUX App identity |
| [`/getting-started`](app/pages/getting-started.vue) | Signed-out guide to Customers, Enquiries and Projects |
| `/daniel-watson` | [Public creator profile](app/pages/daniel-watson.vue) and [CV downloads](public/cv/) |
| `/workspace` | Project Workspace entrance |
| [`/workspace/customers`](app/pages/workspace/customers/index.vue) | Project contacts and each contact’s enquiries |
| [`/workspace/enquiries`](app/pages/workspace/enquiries/index.vue) | Project enquiries, stages and follow-up dates |
| [`/workspace/tasks`](app/pages/workspace/tasks/index.vue) | Independent Project actions with optional Customer or Enquiry links |
| [`/workspace/calendar`](app/pages/workspace/calendar.vue) | Dated tasks and enquiry follow-ups |
| [`/workspace/settings`](../../../packages/extensions/fireux-workspace/app/pages/workspace/settings.vue) | Currency, time zone and regional format |
| [`/workspace/business`](app/pages/workspace/business/index.vue) | Business identity |
| `/workspace/business/overview` | Business selection and active follow-ups |
| [`/workspace/business/enquiries`](app/pages/workspace/business/enquiries/index.vue) | Private enquiries, Customer links, stages and follow-up dates |
| [`/workspace/business/customers`](app/pages/workspace/business/customers/index.vue) | Private contacts for the selected Business, with scoped [detail](app/pages/workspace/business/customers/%5BcustomerId%5D.vue) |
| `/workspace/overview` | Project selection and due follow-ups |
| [`/workspace/identity`](../../../packages/extensions/fireux-workspace/app/pages/workspace/identity.vue) | Project name, description and contact details, with initials or a [private logo](../../../packages/extensions/fireux-workspace/README.md#private-logos) |
| `/workspace/ecosystems` | Unlisted placeholder |
| `/account` | Sign-in |
| `/docs/components` | Components entrance |
| `/apps` | Local App collection |
| [`/users`](app/pages/users/index.vue) | Local User grid with opaque labels |
| `/projects` | Local Project collection |
| `/projects/[id]` | Local Project Detail |

A public FireUX contact channel and terms still need owner approval.
The creator profile is personal.

## Components

The [development-only Library](app/pages/docs/components/index.vue) uses the shared native Docs layout.
[Business](app/pages/docs/components/business.vue) and [Working Index](app/pages/docs/components/working-index.vue)
compose the Workspace and Business components with [fictional records](app/dev/businessStudy.ts).
The examples never load private contacts or enquiries.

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
