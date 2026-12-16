# Misebox GPT context

Updated: 2026-12-09
Role: living context
Scope: Misebox ecosystem and Apps

## Purpose

Route Misebox product and engineering work to its owner, current source, and
verification. This context inherits [AGENTS.md](../../../../../AGENTS.md) and
[FireUX task guidance](../../../../../docs/ai/gpt-context.md). The
[roadmap](../../../../../docs/roadmaps/fireux-priorities.md) owns sequencing and
open decisions.

Misebox serves businesses and professionals who produce, supply, prepare, sell,
deliver, or serve food and beverages. The native Kitchen Workspace is the
operator reference. Component-library fixtures show intended presentation.
Check the owning App before treating a study as a shipped workflow.

## Ownership

| Owner | Responsibility |
| --- | --- |
| FireUX Core | App admission with Ecosystem scope, Auth, AppUser, generic Item, and shared runtime and presentation |
| Domain extensions | Entities, owned Records, trusted operations, and reusable domain components |
| `fireux-misebox` | Shared hospitality presentation and reusable ecosystem composition |
| Consuming App | Routes, navigation composition, layouts, deployment, and App-specific composition |
| Kitchen operator | Authorized management of their Kitchen, Items, and Menus |

The [Misebox Item contract and Detail](../../README.md#misebox-item) supply
shared hospitality presentation. A name is sufficient. Unknown culinary data
stays unknown. Explicit allergen statuses and a serving or quantity basis for
nutrition keep supplied information meaningful. Kitchen and Supplier retain
their records, acquisition, commands, and storage. The consuming App composes
the shared Detail with those records and their owner-specific presentation.

Product packages a capability for use. Workspace is the connected management
environment. App subscription, resource access, and the ability to use a
particular product or capability are separate decisions. The
[Workspace product direction](../../../../../docs/audits/2026-11-30-misebox-workspace-direction.md#product-decisions)
records the agreed hierarchy.

## Native reset Workspace

Start with the [Misebox App README](../../../../../projects/misebox/misebox-app/README.md),
[App registration](../../../../../projects/misebox/misebox-app/nuxt.config.ts),
and [Kitchen layer README](../../../../extensions/fireux-kitchens/README.md).
Misebox assembles the native Core, Kitchen, and Workspace layers. The App owns
the Workspace entrance, direct Kitchen routes, and public
Menu route. The [Bären native Tenant preview](../../../../../projects/misebox/baeren-ringgenberg/native/README.md)
is the designated-Kitchen comparison when that scope matters.

- The [Misebox Workspace entrance](../../../../../projects/misebox/misebox-app/README.md)
  restores Auth or offers Google and guest entry. Core acquires AppUser.
  The layout passes the result of `provideWorkspace()` to
  `provideKitchenWorkspace(workspace)`. Kitchen supplies Identity & Brand, Team,
  its other capability links and the Settings link above the Kitchen pill.
  The Kitchen provider handles creation and membership refresh for an empty
  array, including on direct capability entry.
  An existing reference goes straight to acquisition.
  [Kitchen Workspace](../../../../extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts)
  supplies the reactive Kitchen ID directly to the Item and Menu pages,
  which pass it to their Collection and Detail composables.
- Follow the [Kitchen Identity & Brand scope](../../../../extensions/fireux-kitchens/README.md#kitchen-identity).
  Keep the [App route](../../../../../projects/misebox/misebox-app/app/pages/workspace/identity.vue)
  declarative. Kitchen owns the editor. Keep the landing read-only and
  Settings separate.
- Develop Kitchen → Items → Menus. Kitchen Services and dependent Collection
  and Order routes are retired. Revisit Services after the Menu foundation.
- KitchenItem exists independently of Menus, Recipes, and Services. Its native
  management experience edits name, description and category. MenuItem owns
  commercial identity, pricing, explicit option totals and incremental extras.
- Menu is a Kitchen-scoped Entity. Its sections order references to offerings.
  One preparation can supply multiple offerings. An operator
  edits an existing Menu in [Menu Studio](../../../../../packages/extensions/fireux-kitchens/entities/Menu/components/Studio.vue).
  The preview includes local edits. Only saved edits reach a published guest URL. See the [Menu map](../../../../../docs/concepts/family-menu.md)
  for the offer, channel, and Order boundaries.
- Kitchen owns the [shift books](../../../../extensions/fireux-kitchens/entities/Kitchen/records/Shift/).
  Reports derive from their entries. Team schedules confer no access.
  The shared Overview reads only AppUser `myWorkspaces`. The layout and editor
  share the Kitchen acquired by `provideKitchenWorkspace` for the selected reference.
- Keep selection scoped to the verified account. Preserve account and Kitchen
  isolation in acquisition, command completion, and navigation. Workspace
  navigation grants no access to a Kitchen.

The [runtime map](../../../../../docs/concepts/runtime-filesystem.md#native-references)
shows Entity and Record placement. Read the actual consuming App's registration
before changing a shared layer or assuming a retained runtime is loaded.

### Kitchen onboarding

Follow the [Misebox Workspace entrance](../../../../../projects/misebox/misebox-app/README.md)
and [shared Workspace convention](../../../../../docs/concepts/workspace.md#app-experiences-and-page-structure).
AppUser membership stays independent of Kitchen ownership.

## Authority and data

Trusted commands validate account and exact resource access independently of
browser state. Native Kitchen management follows the
[Kitchen authority contract](../../../../extensions/fireux-kitchens/README.md#native-kitchen-and-its-records),
using the exact server-controlled Kitchen reference for reads and edits.
Publication additionally requires non-anonymous Auth. The public reader
projects only display fields from explicitly published Menus.
Keep private procurement terms, operator data, and protected Kitchen fields
out of guest projections.

Use the [Firestore authority context](../../../../../docs/ai/firestore-mutations-context.md)
for changes involving writes or Rules. The ecosystem's
[infrastructure notes](../infrastructure.md) own verified binding metadata.
The [App connection instructions](../../../../../projects/misebox/misebox-app/README.md#local-firebase-connection)
own startup and verification configuration. Live access and releases require separate
authority.

## Refresh and verification

Start with Git status, the owning App or package README, and the source used by
the affected route. Follow links only as the task needs them. Consult
[Template One context](templates-context.md) for storefront work and the
[Kitchens glossary](../../../../extensions/fireux-kitchens/docs/menu-service-glossary.md)
for product language.

Use Firefox Developer Edition for development and browser verification.
Use disposable data for authorized write verification and proportionate source-owned checks.
Verify the real interaction, exact target and account isolation when those
boundaries change. Local evidence applies to the exercised target and scope.

Update this context when a stable Misebox responsibility or working
convention changes. Keep feature detail next to its source, deliberate open
decisions in the roadmap, and dated evidence in reviews or Git history.
