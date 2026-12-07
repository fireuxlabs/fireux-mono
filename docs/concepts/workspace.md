<!-- docs/concepts/workspace.md -->
# Workspace

Workspace is the optional environment for managing an [entity](fireux.md).
Misebox is the first implementation of the FireUX Workspace page convention.

## App experiences and page structure

An App composes multiple experiences through native Nuxt. Its primary purpose
determines the experience at `/`. A management App can open its Workspace
before an entity exists. Give visitors a useful first action, request sign-in
and account setup where the workflow needs them, and resume a remembered
Workspace after checking the current account's access. FireUX.app opens its
platform Landing, and customer-facing Apps choose an entrance that serves
their customer. Each App composes its own entry experience.

The same conventions apply across App roles and entry experiences. Each page
declares its named layout through `definePageMeta`. Route hierarchy defines URLs
and nested content. The App root renders `NuxtLayout` around `NuxtPage`, and the
selected layout owns the surrounding environment.

Workspace pages render entity components that implement the experience. A route
directory groups related URLs. The Misebox Kitchen and FireUX Project pages
select the named layout directly. Their native `workspace` layout entries
accept only page content. The shared panel displays the acquired entity's name.

## Dashboard pattern

The [Nuxt UI Dashboard template](https://dashboard-template.nuxt.dev/) is the
structural reference for Workspace. Its dashboard group frames the environment.
The sidebar holds entity navigation, the team-switcher pattern informs entity
switching, and the panel holds the operational page. The navbar shows context
and actions. A toolbar can hold page-specific controls. Dashboard search is
a reference for Workspace search when a product needs it.

Workspace connects that structure to entity identity, selection, authorized
reads, and operations. Account manages personal identity and Administration
manages an App or Ecosystem. Operations and Analytics can also use dashboard
structure. Each environment answers a different user need. Core + Entities
remains the FireUX spine.

Keep `LayoutsWorkspace` while it serves its existing consumers. Consider a shared
Dashboard composition when a second environment demonstrates a common
structural responsibility.

## Layout component placement

Native Nuxt layout entry points live in `app/layouts/`. The root composition
component for a layout lives at `app/components/Layouts/<Layout>/index.vue`.
Nuxt discovers it as `Layouts<Layout>`. Supporting components belong in that
same named layout directory when they have a distinct responsibility. Domain
components stay in their own families. The Workspace package supplies the shared
panel. Each consuming App's native layout supplies its entity context and
sidebar composition.

Core owns `LayoutsDefault`, Workspace owns `LayoutsWorkspace`, and Docs
owns `LayoutsDocs`. Each accepts page content through its default slot.
Default and Workspace leave content width to the page. Workspace provides
a dashboard panel. Docs provides a reading area and responsive navigation.
Each composition supplies a single main landmark for its content.

Core's Default remains opt-in. The root supplies `NuxtPage` to the selected
layout's default slot. Genuine route parents use another `NuxtPage` for their
children. Route metadata selects `workspace` by name. Native App adapters
and the shared Workspace panel expose only default page content. Apps compose
Nuxt UI's slots directly for sidebar controls. The panel provides the shared
header and body. A page can render its detail or collection directly and add a
heading or controls when the page needs them.

## Current native Project reference

[Project](../../packages/extensions/fireux-projects/README.md) is the reference
for a native entity with creation and authorized reads. Its server directory
starts with four files:

- `<entity>.model.ts` describes the stored document. Its Firestore path
  establishes identity.
- `create.ts` validates input and creates the entity.
- `read.ts` acquires records and selects response fields.
- `require-read.ts` enforces the server read boundary.

Add files for demonstrated entity or relationship requirements. These four
responsibilities belong to the entity. `useProject({ id })` acquires the
exact Project, and `useProject()` owns Collection and creation.
`useProjectWorkspace(id)` consumes that read and provides the linked
Ecosystems capability. FireUX composes the shared frame and its own routes.

## Native Kitchen reference

[Kitchen](../../packages/extensions/fireux-kitchens/README.md#native-kitchen-layer)
owns collection, detail, creation and update. Its exact read exposes
`capabilities.items` for Kitchen-owned Records. `useKitchenWorkspace(id)`
reuses those Item operations. Collection and Detail invoke their respective
acquisition methods in the consuming page's setup. The layout acquires Kitchen
Detail without opening Item listeners. Misebox owns route IDs, remembered
selection and navigation.

## Routing and access

A Workspace can consume the entity's CRUD through `useEntityWorkspace()`
and compose tools and workflows by capability. CRUD stays with `useEntity()`.
Selection carries identity. A route or a remembered account-scoped choice
can supply it. App designation limits eligible IDs and is enforced at the
data access boundary.

In the current native reference Apps, Kitchen and Project have selection
helpers that remember an ID by account in the current tab. These are current
implementations of remembered selection.

Misebox selects an ID from the account's authorized Kitchen collection.
A FireUX Project URL supplies the candidate ID to Project selection.
Misebox's direct Kitchen pages declare URL context in their metadata and select
the same native layout used by `/workspace`.
Native Bären uses its direct Kitchen URL and the server enforces designation.

The entity's `useKitchen` or `useProject` reader acquires the record
through Core's shared protected acquisition. FireUX supplies the route ID
explicitly to the Project readers. The layout and Detail use
the same endpoint and share its record. App roots key their Workspace
layout and page scopes at identity changes, so a new entity binds to a
fresh endpoint and obsolete scopes can release their reads. The server
still verifies every request independently.

App-owned native layouts compose the Dashboard group, sidebar, navigation
and controls using Nuxt UI. Misebox places the Kitchen switcher above the
user menu. The shared `LayoutsWorkspace` panel consumes the exact entity
and owns the heading and main landmark. Its only slot holds page content.

Exact Workspace reads use the entity's `require-read.ts` guard, named
`require<Entity>Read`. The guard sets `Cache-Control: private, no-store`,
requires a signed-in account, and validates the route ID through Core's
`requireDocumentId`. Server read boundaries enforce any designation supplied
by trusted App runtime configuration. Designation limits the target. Management
authority requires its own verification.
The native Kitchen and Project readers acquire documents owned by the verified
User. On the original Misebox target, the Kitchen read boundaries use the
temporary [historical account association path](../../packages/extensions/fireux-kitchens/README.md#native-kitchen-layer).
Items, Menus and Services reuse the same Kitchen read boundary.
Entity acquisition, selection and authorization stay with the App and entity owners.
FireUX provides an Overview at `/projects/{id}` and an Ecosystems section at
`/projects/{id}/ecosystems`. The section reads Ecosystems whose existing
`project_id` matches the owned Project in the configured runtime database.
Ecosystem is an independent Core entity and its Project relationship is optional.

## Historical composition

[Workspace](../../packages/extensions/fireux-workspace/README.md) historically provided
an optional management shell and shared team and onboarding utilities.

The historical Misebox App composed the shell in a parent route with a nested
route outlet. Domain packages owned models, readers, capabilities, access
policy and trusted commands.

Route grouping does not define data ownership or grant authority. Domain readers
and commands verify the current App, actor and exact target under their own
policies. See [Firestore ownership](firestore-entity.md).
