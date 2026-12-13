<!-- docs/concepts/workspace.md -->
# Workspace

Workspace is the optional environment for managing an [entity](fireux.md).
Misebox is the first implementation of the FireUX Workspace page convention.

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
`NuxtPage`. The index page owns the Workspace entrance. FireUX opens its
public Landing at `/`. Misebox aliases `/` to its Workspace index so the
alias applies only to the entrance. Explicit Entity URLs remain independently
addressable.

Use the longest meaningful nesting for operator destinations. Misebox puts
Kitchen Items under `/workspace/menus/items`, with Item Detail at
`/workspace/menus/items/:itemId`. Kitchen owns Items. Public namespaces
such as `/menus` are reserved for public-facing experiences.

## Dashboard pattern

The [Nuxt UI Dashboard template](https://dashboard-template.nuxt.dev/) is the
structural reference for Workspace. Its dashboard group frames the environment.
The sidebar presents the App wordmark, navigation and account identity. FireUX
and Misebox use the same Workspace navigation for guests and signed-in users.
Each App owns its native Overview, Identity & Brand, Team and Settings pages.
The panel uses the native Workspace navbar and renders the page content.
The FireUX Platform and Misebox layouts pass their domain menus through the
shared dashboard's `navigation` slot. Their App-owned pages use the same
Workspace layout before and after Entity acquisition.

## Layout ownership

Core owns the native [Default layout](../../packages/core/fireux-core/app/layouts/default.vue)
for the shared header, main content and footer. FireUX Workspace owns the native
[Workspace layout](../../packages/extensions/fireux-workspace/app/layouts/workspace.vue)
for the operator experience. The layout composes the sidebar and renders
page content in the panel's default slot.

Tenant operator experiences use Workspace. A Tenant's branded public chrome
belongs in its own `landing` layout. Standalone and Ecosystem Apps use Default
for standard public pages and may provide specialist layouts when needed.
FireUX Docs owns the shared native [`docs` layout](../../packages/extensions/fireux-docs/app/layouts/docs.vue).

## Kitchen and Project references

[`useKitchen(id)`](../../packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchen.ts)
and [`useProject(id)`](../../packages/extensions/fireux-projects/entities/Project/composables/useProject.ts)
each acquire one authorized Entity through `detail: { data, status, error }`.
`useKitchenWorkspace()` composes `useWorkspace()` and derives the Kitchen ID
from AppUser `myWorkspaces` and exposes Kitchen Detail on demand.
Item and Menu pages use that ID to scope their Collection and Detail operations.
FireUX supplies a Project ID from the same AppUser contract to
`useProjectWorkspace(id)`. Each entrance uses the primary reference when it
matches its Entity type, then the first reference of its own type when there
is no matching primary.

At both Workspace entrances, the acquired Entity supplies the navbar name and
the DetailCard. An empty reference array leaves the main panel empty.

## Routing and access

The consuming App owns navigation. CRUD stays with the Entity.
App designation limits eligible IDs and is
enforced at the data access boundary.

The shared Workspace layout provides Auth and AppUser through Vue
context and composes the Nuxt UI dashboard. The App owns the experience and
the Entity owns acquisition. The Workspace Foundation rebuild starts with
identity and one Entity. Interactive switching remains deferred. See the
[current checkpoint](../roadmaps/fireux-priorities.md#current-checkpoint).

Exact Workspace reads use the entity's `require-read.ts` guard, named
`require<Entity>Read`. The guard sets `Cache-Control: private, no-store`,
requires a signed-in account, and validates the route ID with Core’s Firestore document ID check. Server read boundaries enforce any designation supplied
by trusted App runtime configuration. Designation limits the target.
Project authorizes its own reads. In the Kitchen Workspace MVP, a verified
account’s exact Kitchen reference in Misebox AppUser `myWorkspaces` authorizes
reads and edits. The trusted Kitchen creation operation creates the reference
atomically. Items and Menus reuse the
[Kitchen membership boundary](../../packages/extensions/fireux-kitchens/README.md#native-kitchen-layer).
The App supplies the ID and the Entity owns acquisition and authorization.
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
