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
| `/projects` | Owned Projects and explicit creation |
| `/projects/[id]` | Workspace overview with owner-checked Project detail |
| `/projects/[id]/ecosystems` | Read-only list of Ecosystems explicitly linked to the owned Project |

## Components

The development-only Library uses the shared FireUX Docs layout. FireUX owns
its [Item study](app/pages/docs/components/item.vue), which demonstrates
Pill, Card and Detail with generic Item data and shows how to extend Detail
through its default slot.

## Local development

First start Auth and Firestore from the App directory. Use a Firebase CLI
with the emulator runtime available.

```sh
cd projects/fireux/fireux-app
firebase emulators:start --config firebase.emulator.json --project demo-fireux-projects --only auth,firestore
```

Seed the App and Ecosystem documents in the disposable database:

```sh
curl -fsS -X PATCH \
  'http://127.0.0.1:21651/v1/projects/demo-fireux-projects/databases/user-provisioning/documents/apps/fireux-app' \
  -H 'Authorization: Bearer owner' -H 'Content-Type: application/json' \
  -d '{"fields":{"name":{"stringValue":"FireUX"},"role":{"stringValue":"global"},"status":{"stringValue":"active"},"ecosystem_id":{"stringValue":"fireux"},"tagline":{"stringValue":"Build and manage your FireUX projects."}}}'
curl -fsS -X PATCH \
  'http://127.0.0.1:21651/v1/projects/demo-fireux-projects/databases/user-provisioning/documents/ecosystems/fireux' \
  -H 'Authorization: Bearer owner' -H 'Content-Type: application/json' \
  -d '{"fields":{"name":{"stringValue":"FireUX Ecosystem"},"status":{"stringValue":"active"}}}'
```

From the repository root, run `pnpm dev:fireux` and visit
[FireUX App on port 3000](http://127.0.0.1:3000). Sign in with a fictitious
Google emulator account and create a User profile on the home page. Open
My projects to create a Project.

The development command reads [env.defaults](env.defaults) and optional
`.env`. Firebase Admin targets the named `user-provisioning` database in
`demo-fireux-projects` and uses loopback Firestore and Auth emulators.
Browser Auth uses the public emulator connection. The following public
runtime values supply consent links:
`NUXT_PUBLIC_PROFILE_CONSENT_TERMS_URL` and
`NUXT_PUBLIC_PROFILE_CONSENT_PRIVACY_URL`. Development defaults link to
clearly marked emulator fixtures. Production consent URLs and the Project
creation policy need release approval. The native build keeps the Core
Firebase defaults and the existing development-only write guards.

The historical platform runtime and release configuration are recoverable
from checkpoint `001aac66d`. The active App uses the native Nuxt entry point
at this directory.
