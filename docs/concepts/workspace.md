<!-- docs/concepts/workspace.md -->
# Workspace

**Workspace owns the working environment. The selected entity owns the work
performed within it. The App composes both.**

## Context and capabilities

The owning Nuxt layout calls [`provideWorkspace()`](../../packages/extensions/fireux-workspace/app/composables/useWorkspace.ts)
once. It exposes Core Auth and the shared AppUser Detail acquisition to descendants through `useWorkspace()`.
An App with an Entity Workspace passes the returned context directly to
its Entity provider in the same layout. Both providers use Vue `provide`
and `inject` with typed `InjectionKey` values. Use native Nuxt discovery for
components and composables. The App layout replaces the layer fallback,
so only one layout establishes context.

- **Shared Workspace capabilities** operate on shared context. Both Apps route
  `/workspace/overview` to [WorkspaceOverview](../../packages/extensions/fireux-workspace/app/components/Workspace/Overview.vue).
  Sidebar and Overview render neutral loading indicators through hydration
  and until Auth resolves. Sidebar presents signed-out and anonymous visitors
  as Guest. Overview invites signed-out visitors to sign in. For any UID,
  including an anonymous one, it waits for the shared `appUserDetail` result
  and displays an error, an empty list message or each reference’s type and ID.
  No selection, Entity read or successful Entity acquisition is required.
- **Entity Workspace capabilities** use the selected Entity's scope. The
  provider selects the first matching reference in Core's server-controlled
  `AppUser.myWorkspaces`, passes its reactive ID to the Entity composable
  once and supplies capability navigation. Descendants inject the established
  context with `useKitchenWorkspace()` or `useProjectWorkspace()`. They reuse
  that acquisition across route changes. Data operations and authorization
  stay with the owning Entity.
- **Apps** declare routes and compose the shared and Entity providers in
  their layouts. Keep pages declarative. The [Misebox layout](../../projects/misebox/misebox-app/app/layouts/workspace.vue)
  and [FireUX Platform layout](../../projects/fireux/fireux-app/app/layouts/workspace.vue)
  demonstrate this composition.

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
consumes the selected Detail from its provider. Share capability-specific
reads and write coordination at the nearest common consumer.
Let a child own a local draft when its lifetime matches the interaction.
[Menu Studio](../../packages/extensions/fireux-kitchens/entities/Menu/components/Studio.vue)
shares local price drafts by Item ID between the
[inline editor](../../packages/extensions/fireux-kitchens/entities/Menu/components/Item.vue)
and customer preview. Drafts survive section changes and reordering. A successful
save, cancellation, removal or change of scope discards the affected draft.
Use native component models for controls shared with a Collection.

For example, the [Misebox Identity & Brand page](../../projects/misebox/misebox-app/app/pages/workspace/identity.vue)
renders [KitchenIdentity](../../packages/extensions/fireux-kitchens/entities/Kitchen/components/Identity.vue).
`KitchenIdentityForm` saves text on blur and `KitchenCurrency` asks for explicit
confirmation. Entity composables own acquisition and operations. Server
operations own persistence and authoritative validation.

## App experiences and page structure

An App composes multiple experiences through native Nuxt. Its primary purpose
determines the experience at `/`. A management App can open its Workspace
before an Entity ID is available. FireUX opens its platform Landing, and
Misebox opens Workspace. Each App composes its own entry experience.

The same conventions apply across App roles and entry experiences. Each page
declares its named layout through `definePageMeta`. Route hierarchy defines URLs
and nested content. The App root renders `NuxtLayout` around `NuxtPage`, and the
selected layout owns the surrounding environment.

The App's `/workspace` parent renders its native capability pages through
an unconditional `NuxtPage`. When access or loading state gates the child,
render that state inside the page slot so Nuxt can track the nested route.
The index page owns the Workspace entrance. FireUX opens its
public Landing at `/`. Misebox aliases `/` to its Workspace index so the
alias applies only to the entrance. Explicit Entity URLs remain independently
addressable.

Use the shortest route that preserves the necessary context. Navigation
nesting supports discovery and need not mirror URL nesting. Misebox shows
Items beneath Menus in the sidebar. Both belong to Kitchen independently,
with Collections at `/workspace/items` and `/workspace/menus` and Detail at
`/workspace/items/:itemId` and `/workspace/menus/:menuId`. Public namespaces
such as `/menus` are reserved for public-facing experiences.

## Workspace presentation

[WorkspaceShell](../../packages/extensions/fireux-workspace/app/components/Workspace/Shell.vue)
uses the native Nuxt UI `UDashboardGroup`, `UDashboardPanel` and
`UDashboardNavbar`. Its default slot places page content in the panel body.
The panel supplies responsive padding. Align management content to its
leading edge. A capability can limit its width while retaining that edge.
Avoid a second container or horizontal padding around the entire page.
[WorkspaceSidebar](../../packages/extensions/fireux-workspace/app/components/Workspace/Sidebar.vue)
uses `UDashboardSidebar` for desktop and mobile. It owns the wordmark,
shared Overview link and Auth account pill. It combines Overview with the
Entity navigation supplied through the Shell's `items` prop.

The App supplies a reactive `UUser` pill linking to `/workspace` when the
selected Entity is available. The Shell passes its named `entity` slot to
the Sidebar's default slot above Account. Misebox also places Kitchen
Settings above its pill. The wordmark returns to the Workspace entrance.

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
as a fallback for Apps without their own Workspace layout. It provides
shared context and renders the same Shell without Entity-specific content.

Tenant operator experiences use Workspace. A Tenant's branded public chrome
belongs in its own `landing` layout. Standalone and Ecosystem Apps use Default
for standard public pages and may provide specialist layouts when needed.
FireUX Docs owns the shared native [`docs` layout](../../packages/extensions/fireux-docs/app/layouts/docs.vue).

## Workspace creation

Anonymous and registered Firebase identities can create Workspace Entities.
Registration is optional. Establish App admission and AppUser membership
first. The owning Entity validates authority and creates the document and
its exact `{ type, id }` reference atomically. Preserve existing references
and unrelated membership fields. References provide discovery. The Entity
determines whether a reference also grants access.

Kitchen and Project providers call [`useWorkspaceProvisioning(workspace, provision)`](../../packages/extensions/fireux-workspace/app/composables/useWorkspaceProvisioning.ts).
It observes the existing AppUser Detail, invokes the Entity command only for
an acquired empty `myWorkspaces`, and refreshes membership after success.
It returns a reactive error and cancels pending commands on account change
or disposal. The Entity rechecks emptiness inside its transaction so concurrent
requests and reloads cannot create additional Entities.
Explicit additional creation is separate and preserves the existing selection.

Each Entity Workspace provider exposes one reactive `error` for provisioning,
AppUser acquisition or Entity Detail failure. It preserves the original error.
Consumers show the failure before checking for pending or empty membership.

## Kitchen and Project references

Kitchen and Project implement this onboarding convention. Other Workspace
Entities await owner-level alignment.

### Misebox

[`provideKitchenWorkspace(workspace)`](../../packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts)
shares one [`useKitchen().detail(kitchenId)`](../../packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchen.ts)
acquisition with the sidebar and editor. Nitro returns the authorised
Kitchen projection. Kitchen supplies Identity & Brand, Team, Settings and its other capability
links. Items and Menus are parallel Kitchen branches. Their Collection and
Detail operations consume the selected Kitchen ID directly.

Direct capability entry uses the same provisioning lifecycle independently
of the Kitchen editor.

### FireUX Platform

[`provideProjectWorkspace(workspace)`](../../packages/extensions/fireux-projects/entities/Project/composables/useProjectWorkspace.ts)
shares the protected [`useProject().detail(projectId)`](../../packages/extensions/fireux-projects/entities/Project/composables/useProject.ts)
Detail read between the sidebar and Project Detail. Nuxt `useFetch` keys the
request by UID and Project ID. A nonempty list without a Project leaves it
unselected. See [Project creation](../../packages/extensions/fireux-projects/README.md). The provider supplies the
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
