<!-- packages/ecosystem/fireux-misebox/docs/ai/misebox-context.md -->
# Misebox GPT context

Inherit [AGENTS.md](../../../../../AGENTS.md) and [global guidance](../../../../../docs/ai/gpt-context.md).
Use this context for hospitality product work. The [roadmap](../../../../../docs/roadmaps/fireux-priorities.md)
holds priorities. Component studies illustrate intent. Verify behaviour in the App.

## Ownership

| Owner | Responsibility |
| --- | --- |
| FireUX Core | App admission with Ecosystem scope, Auth, AppUser and shared runtime and presentation |
| Domain extensions | Entities, embedded models, trusted operations and reusable domain components |
| `fireux-misebox` | Shared hospitality presentation and reusable ecosystem composition |
| Consuming App | Routes, navigation composition, layouts, deployment, and App-specific composition |
| Kitchen operator | Authorized management of their Kitchen, Items, and Menus |

The [presentation frame](../../app/Workspace/components/Presentation.vue) receives
identity, links and slotted content. The consuming App owns data access and
navigation. Keep the authenticated component study private.

The [Misebox Item contract and Detail](../../README.md#misebox-item) supply
shared hospitality presentation. A name is sufficient. Unknown culinary data
stays unknown. Explicit allergen statuses and a serving or quantity basis for
nutrition keep supplied information meaningful. Kitchen and Supplier retain
their records, acquisition, commands, and storage. The consuming App composes
the shared Detail with those records and their owner-specific presentation.

Product packages a capability for use. Workspace is the connected management
environment. App subscription, resource access, and the ability to use a
particular product or capability are separate decisions.

[Bangin Coffee](../../../../../projects/misebox/bangin-coffee/nuxt.config.ts)
uses the native Misebox layer for a public enquiry site. It links to the
operator's form without selecting Kitchen, Workspace or browser Auth.

[Bären](../../../../../projects/misebox/baeren-ringgenberg/nuxt.config.ts)
and [La Tap Berne](../../../../../projects/misebox/la-tap-berne/nuxt.config.ts)
serve their own venue information through the native layer. The historical
Place URLs lead to App-owned visitor details. These sites do not read live
Place, staff, order or directory data. Bären retains the operator's external
room reservation link. Confirm operations with the owner before release.

The operator can supply a published customer link in `NUXT_PUBLIC_MENU_URL`.
[Link validation](../../app/utils/publishedMenuLink.ts) accepts only the
Misebox customer path `https://misebox.app/menu/<kitchenId>/<menuId>` with
URL-safe identifiers. Verify the exact Kitchen and published Menu before
configuring a site. Without a valid link the venue provides contact or
directions. The destination enforces publication on each visit. An App ID,
Place ID or template cannot establish a Kitchen binding.

## Native reset Workspace

Start with the [Misebox App README](../../../../../projects/misebox/misebox-app/README.md),
[App registration](../../../../../projects/misebox/misebox-app/nuxt.config.ts),
and [Kitchen layer README](../../../../extensions/fireux-kitchens/README.md).
Misebox selects Kitchen, Workspace and `fireux-misebox/nuxt` in that order.
The [Ecosystem layer](../../nuxt.config.ts) inherits Core. The App owns
the Workspace homepage, direct Kitchen routes, standalone [Menu Studio](../../../../../projects/misebox/misebox-app/README.md#standalone-menu-studio)
and the public customer Menu route. Studio reuses the read-only Menu Detail. The selected Kitchen and trusted server checks govern
editing. Discovery is separate from direct-link publication.
The [Bären native Tenant preview](../../../../../projects/misebox/baeren-ringgenberg/native/README.md)
is deferred. Its former single-venue restriction is historical. The preview
loads no Kitchen layer or Firebase configuration.

[Kitchen Workspace](../../../../extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts)
reads the selected Kitchen through its ordinary Entity operation.
[Workspace Kitchen](../../../../../projects/misebox/misebox-app/app/components/Workspace/Kitchen.vue)
passes the validated [Workspace](../../../../extensions/fireux-workspace/README.md)
selection to Item and Menu pages. The [Workspace Menu editor](../../../../extensions/fireux-kitchens/entities/Menu/components/Workspace/Detail.vue)
assigns existing Items or creates an Item and its placement atomically.
Standalone Item creation leaves it unassigned. Preserve UID and Kitchen
isolation in navigation, acquisition and command completion. Direct entry never
creates a Kitchen. Deferred pages must not acquire their own capability records.

Use the [Menu map](../../../../../docs/concepts/family-menu.md) for commercial
composition and the [Kitchen glossary](../../../../extensions/fireux-kitchens/docs/menu-service-glossary.md)
for product language. Shift books belong to Kitchen. Reports derive from their
entries. Team schedules grant no access.

## Authority and data

For ordinary authorised use, use Daniel’s existing Firebase identity,
Misebox AppUser and La Tap Berne Workspace. This identifies the target only.
Use isolated fixtures for tests that could affect real data or access.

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

Check the affected route and layer registration. Use [Template One](templates-context.md)
for storefront work and Firefox Developer Edition for browser verification.
Verify the real interaction, exact target and account isolation with disposable
data for authorised writes. Refresh this context when stable ownership or
working conventions change.
