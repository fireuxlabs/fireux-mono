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
| FireUX Core | App and Ecosystem identity, Auth, User, AppUser, generic Item, and shared runtime and presentation |
| Domain extensions | Entities, owned Records, trusted operations, and reusable domain components |
| `fireux-misebox` | Shared hospitality presentation and reusable ecosystem composition |
| Consuming App | Routes, navigation, layouts, deployment, and App-specific composition |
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
  composes shared identity with the first explicit `myKitchens` reference.
  [Kitchen Workspace](../../../../extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts)
  resolves that Kitchen and [Item Workspace](../../../../extensions/fireux-kitchens/entities/Kitchen/records/Item/composables/useKitchenItemWorkspace.ts)
  coordinates authorized acquisition and edits for the canonical Item pages
  under `/workspace/menus/items`.
- The [Service Catalogue](../../../../extensions/fireux-kitchens/entities/Kitchen/records/Service/shared/catalogue.ts)
  declares the capabilities shown at `/workspace/services`. The
  [authorised Service reader](<../../../../extensions/fireux-kitchens/server/api/kitchen/[id]/services.get.ts>)
  reads the selected Kitchen's `offerings` and supplies linked Menu names.
  Catalogue membership by itself creates no Service setup.
- KitchenItem exists independently of Menus, Recipes, and Services. Its native
  management experience edits identity, classification and availability.
  Existing Item amounts are recorded
  history. MenuItem owns its placement's selling price in Kitchen currency.
- Menu is a Kitchen-scoped Entity and owns its ordered placements. An operator
  can create a private draft and publish it at a guest URL. Saved edits update
  the same Menu. See the [Menu map](../../../../../docs/concepts/family-menu.md)
  for the offer, channel, and Order boundaries.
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
including App-scoped Dev authority for Kitchens covered by a valid grant.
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

Use Firefox Developer Edition through the existing FireUX Launcher for local
browser verification. Keep Chrome available for the developer. Use
disposable data for authorized write verification and proportionate source-owned checks.
Verify the real interaction, exact target and account isolation when those
boundaries change. Local evidence applies to the exercised target and scope.

Update this context when a stable Misebox responsibility or working
convention changes. Keep feature detail next to its source, deliberate open
decisions in the roadmap, and dated evidence in reviews or Git history.
