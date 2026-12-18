<!-- docs/concepts/workspace.md -->
# Workspace

**Workspace owns the working environment. The selected entity owns the work
performed within it. The App composes both.**

## Context and capabilities

[useWorkspace()](../../packages/extensions/fireux-workspace/app/composables/useWorkspace.ts)
supplies Auth and acquires [Workspace references](../../packages/extensions/fireux-workspace/server/api/workspace/index.get.ts)
through native `useFetch` keyed by App and UID. The server verifies the
caller and App, then reads membership once. It returns only the identity
and validated references. Each domain selects its first matching reference and passes
that reactive ID to its own Detail operation. Consumers share keyed data.
Each call still establishes local reactive effects.

- [Overview](../../packages/extensions/fireux-workspace/app/components/Workspace/Overview.vue)
  displays the reference types and IDs without requesting Entity data.
- Capability pages acquire their own data. Misebox keys editing surfaces by
  UID and Kitchen ID to discard drafts when the participant or Kitchen changes.
- [Explicit Kitchen inspection](../../projects/misebox/misebox-app/app/pages/kitchens/%5Bid%5D/index.vue)
  and the Kitchen directory are deferred. Their pages display headings only.

## Capability conventions

Classify a capability by the responsibility it serves.

| Class | Scope | Examples |
| --- | --- | --- |
| Shared Workspace | Operates on shared context independently of Entity selection. | Overview |
| Common Entity Workspace | Recurs across domains. Each adopting Entity owns its implementation. | Identity, Team, Settings, Reports |
| Domain-specific Entity Workspace | Serves the selected Entity’s domain workflows. | Menus, Prep & Production, Food Safety |

Vocabulary, ownership and implementation are independent decisions.
**Standardise vocabulary early. Establish implementations independently.
Centralise only demonstrated repetition.**

- **Vocabulary.** Use consistent names, routes and composition where the
  responsibility matches. Identity describes the Entity, Team concerns the
  people working together, Settings holds operational configuration and
  Reports interprets recorded results. Domain labels can be more specific.
- **Ownership.** Each Entity can adopt, develop and enrich a common capability
  independently. It owns the capability component, data, CRUD and validation.
- **Implementation.** Prefer native Nuxt discovery, Vue composition, shared
  presentation primitives and semantic styles. Avoid generic capability
  infrastructure. Each Entity determines the fields it needs.

Preserve the capability’s purpose when simplifying its implementation. Deliver
the minimum useful behaviour across the agreed MVP before enriching individual
capabilities. Historical implementations remain evidence for enrichment.
[Trace and Shape](family-workspace-capability-tool.md#capability-discovery)
inform scope decisions. Examples and discovery candidates are optional.

### Component composition

Use the [component vocabulary](runtime-filesystem.md#domain-component-surfaces)
and [acquisition contract](fireux.md#client-acquisition). A Workspace view
consumes the selected Detail through its domain composable. Share capability-specific
reads and write coordination at the nearest common consumer.
Let a child own a local draft when its lifetime matches the interaction.
[Menu Studio](../../packages/extensions/fireux-kitchens/entities/Menu/components/Studio.vue)
shares local price drafts by Item ID between the
[inline editor](../../packages/extensions/fireux-kitchens/entities/Menu/components/Item.vue)
and customer preview. Drafts survive section changes and reordering. A successful
save, cancellation, removal or change of scope discards the affected draft.
Use native component models for controls shared with a Collection.

In Misebox, Menu Studio composes
[KitchenCurrency](../../packages/extensions/fireux-kitchens/entities/Kitchen/components/Currency.vue)
for explicit confirmation when currency is missing. Entity composables own acquisition and operations. Server
operations own persistence and authoritative validation.

## App experiences and page structure

An App composes multiple experiences through native Nuxt. Its primary purpose
determines the experience at `/`. A management App can open its Workspace
before an Entity ID is available. FireUX opens its platform Landing, and
Misebox opens Workspace. Each App composes its own entry experience.

The App root renders `NuxtLayout` around `NuxtPage`. Each Workspace page
declares `definePageMeta({ layout: 'workspace' })`. Separate Misebox pages at
`/` and `/workspace` render `KitchenWorkspaceIndex`. FireUX keeps a public
landing at `/`. Explicit Entity URLs remain independently addressable.

Use the shortest route that preserves the necessary context. Navigation
nesting supports discovery and need not mirror URL nesting. Misebox shows
Items beneath Menus in the sidebar. Both belong to Kitchen independently,
with Collections at `/workspace/items` and `/workspace/menus` and Detail at
`/workspace/items/:itemId` and `/workspace/menus/:menuId`. Public namespaces
such as `/menus` are reserved for public-facing experiences.

## Workspace presentation

The [shared Workspace layout](../../packages/extensions/fireux-workspace/app/layouts/workspace.vue)
renders the consuming App's `WorkspaceLayout` through Nuxt component discovery.
The [Misebox](../../projects/misebox/misebox-app/app/components/WorkspaceLayout.vue)
and [Platform](../../projects/fireux/fireux-app/app/components/WorkspaceLayout.vue)
components arrange a domain Sidebar and a scrolling panel with the page slot.
Misebox sets its Workspace body class in its App layout.
The [shared Sidebar](../../packages/extensions/fireux-workspace/app/components/Workspace/Sidebar.vue)
provides the wordmark link, Overview and native Nuxt UI navigation.
Each domain supplies its destinations and its Footer inside the Sidebar.
Navigation is independent of document acquisition. The Footer links the
selected Entity name to `/workspace` and composes Core's
[UserMenu](../../packages/core/fireux-core/app/components/User/Menu.client.vue).

### Working experiences

Collection and Detail describe what an owner acquires. The operator's task
determines how to present it. Misebox demonstrates four UX families.

| Experience | Task | Reference |
| --- | --- | --- |
| Gallery | Recognise and open one of a few subjects | Menu Collection |
| Catalogue | Search, filter and compare many subjects | Item Collection |
| Profile | Inspect and edit one subject | Item Detail |
| Studio | Compose a result and evaluate its preview | Menu Detail |

An owner can use several families. They require no persisted classification.
Core supplies [shared styling](../../packages/core/fireux-core/README.md#shared-styling).
The App applies its visual identity to the Workspace. Domain components own
the vocabulary, specialist controls and content. Customer previews use the
same renderer and appearance as the public Menu.

## Layout ownership

Core owns the native [Default layout](../../packages/core/fireux-core/app/layouts/default.vue)
for the shared header, main content and footer. FireUX Workspace owns the native
[Workspace layout](../../packages/extensions/fireux-workspace/app/layouts/workspace.vue)
for management pages. Each App owns the arrangement of its regions.

Tenant Workspace composition is [deferred](../../projects/misebox/baeren-ringgenberg/native/README.md).
Standalone and Ecosystem Apps use Default
for standard public pages and may provide specialist layouts when needed.
FireUX Docs owns the shared native [`docs` layout](../../packages/extensions/fireux-docs/app/layouts/docs.vue).

## Workspace creation

Anonymous and registered Firebase identities can create Workspace Entities.
Registration is optional. Establish App admission and AppUser membership
first. The owning Entity validates authority and creates the document and
its exact `{ type, id }` reference atomically. Preserve existing references
and unrelated membership fields. References provide discovery. The Entity
determines whether a reference also grants access.

The [Kitchen](../../packages/extensions/fireux-kitchens/entities/Kitchen/components/WorkspaceIndex.vue)
and [Project](../../packages/extensions/fireux-projects/entities/Project/components/WorkspaceIndex.vue)
landing components offer explicit first creation. On that action, they call
`useAppUser().create()` only for `APP_MEMBERSHIP_NOT_FOUND`. For an existing
membership, absent and empty `myWorkspaces` both resolve to an empty list.
[Malformed references](../../packages/extensions/fireux-workspace/server/read.ts)
fail with HTTP 409 and block creation. The transaction checks emptiness again,
creates an independently identified document and updates the membership.
On success the component refreshes the Workspace. Account changes and disposal
cancel pending client work. Direct capability reads never provision.
Additional Project creation remains a separate operation.

## Kitchen and Project references

Kitchen and Project implement this onboarding convention. Other Workspace
Entities await owner-level alignment.

### Misebox

[`useKitchenWorkspace()`](../../packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts)
shares one [`useKitchen().detail(kitchenId)`](../../packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchen.ts)
projection with the Footer and active capabilities. The Sidebar retains
[deferred destinations](../../projects/misebox/misebox-app/README.md#deferred-destinations).
Items and Menus are parallel Kitchen branches. Their Collection and
Detail operations consume the selected Kitchen ID directly.

Item and Menu pages link to the Workspace when selection is unavailable.

### FireUX Platform

[`useProjectWorkspace()`](../../packages/extensions/fireux-projects/entities/Project/composables/useProjectWorkspace.ts)
shares the protected [`useProject().detail(projectId)`](../../packages/extensions/fireux-projects/entities/Project/composables/useProject.ts)
Detail read between the footer and Project Detail. Nuxt `useFetch` keys the
request by UID and Project ID. A nonempty list without a Project leaves it
unselected. See [Project creation](../../packages/extensions/fireux-projects/README.md). The Sidebar supplies the
Ecosystems link to the existing empty destination.

## Routing and access

Route grouping and selection grant no authority. Interactive switching is
deferred. See the [current checkpoint](../roadmaps/fireux-priorities.md#current-checkpoint).

Protected Detail endpoints set `Cache-Control: private, no-store`, verify
Firebase identity and validate the route ID with Core’s Firestore document ID check. Server read boundaries enforce any designation supplied
by trusted App runtime configuration. Designation limits the target.
Project authorizes its own reads. In the Kitchen Workspace MVP, a verified
account’s exact Kitchen reference in Misebox AppUser `myWorkspaces` authorizes
reads and edits. The trusted Kitchen creation operation creates the reference
atomically. Items and Menus reuse the
[Kitchen membership boundary](../../packages/extensions/fireux-kitchens/README.md#native-kitchen-layer).
Project reads require a verified Firebase identity and a matching
[Project owner UID](../../packages/extensions/fireux-projects/entities/Project/server/read.ts).

## Historical composition

[Workspace](../../packages/extensions/fireux-workspace/README.md) historically provided
an optional management shell and shared team and onboarding utilities.

The historical Misebox App composed the shell in a parent route with a nested
route outlet. Domain packages owned models, readers, capabilities, access
policy and trusted commands.

Route grouping does not define data ownership or grant authority. Domain readers
and commands verify the current App, actor and exact target under their own
policies. See [Firestore ownership](firestore-entity.md).
