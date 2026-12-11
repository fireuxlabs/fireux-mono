<!-- packages/extensions/fireux-kitchens/README.md -->
# FireUX Kitchens

Updated: 2026-11-07
Role: package landing map, not canon

`fireux-kitchens` owns reusable Kitchen domain contracts, Workspace surfaces,
Tools and trusted server behaviour. Apps install and compose the package.
Follow the [repo working rules](../../../AGENTS.md). Start with the source owner
for the relevant Kitchen capability.

See the [Menu and service glossary](docs/menu-service-glossary.md) for Kitchen
terminology and the current customer/staff boundary.

## Native Kitchen and its records

The [Kitchen instructions](AGENTS.md) define the Entity and capability
boundaries for the native Workspace.

The [Kitchen contract](entities/Kitchen/server/kitchen.model.ts) uses a generated
Firestore document ID for new Kitchens. The document path supplies the domain
`id`. The contract requires `name` and `description`. Creation stores an empty
description when the operator leaves it blank. Slug, operating
currency, visibility, operational context, short name and artwork are optional.
Kitchen owns its presentation. An optional explicit `place_id` references a
Place whose information can populate Kitchen identity.
Kitchen may exist without any assigned people. `owner_id` identifies the legal
owner and responsible contact. `manager_id` identifies the Misebox professional
who manages the Workspace on the owner's behalf and can act as an Operator.
`operator_ids` identifies team members whose access follows their membership
and entitlements. Dev is an AppUser role with Manager and Operator capabilities
within its App scope. Management authority establishes no legal ownership.
Authenticated reads project Kitchen-owned presentation and keep operational
context and authority assignments out of the directory payload. Kitchen
creation and editing are paused in the native UI. Creation requires active
Misebox membership and a FireUX profile and creates an unassigned Kitchen.
The [authority check](entities/Kitchen/server/access.ts) gates management on a direct
Manager assignment or a Dev membership with a valid grant to that Kitchen.
Owners, Operators and currently granted members can read the Kitchens in their
authorized scope. Manager operations still require the Misebox Workspace App.

[Menu](entities/Menu/shared/menu.model.ts) is an entity with Kitchen-scoped storage.
[KitchenItem](entities/Kitchen/records/Item/shared/item.model.ts) is a Kitchen-owned
record. Their current branches are `kitchens/{kitchenId}/menus` and
`kitchens/{kitchenId}/items`. A private draft has ordered
[MenuItem placements](entities/Menu/shared/records/Item/item.model.ts) referencing
KitchenItems. The packet price is the Menu's base selling price. The Kitchen
supplies the operating currency. A draft may have unpriced placements and
requires a valid Kitchen currency to set a price. In this slice a Kitchen can
set its currency once. [Native Menu reads](entities/Menu/server/read.ts) retain the
historical format and publication status projection.
The Workspace Menus capability uses [`useMenu()`](entities/Menu/composables/useMenu.ts).
[Menu management writes](entities/Menu/server/manage.ts) require an authorized write target and Kitchen ownership and act on a flat ordered list. Removing a placement leaves the
KitchenItem intact. Publication toggles visibility on the same Menu document.
The [public reader](entities/Menu/server/public.ts) projects only published native Menus
and their MenuItem selling amounts in Kitchen currency.

The native layer follows the [entity-first placement convention](../../../docs/concepts/runtime-filesystem.md).
Kitchen and Menu have separate source roots within each runtime that owns code.

Future branches use `offerings`, `orders`, `ingredients`, `recipes`, `prep`,
`stations`, `team` and `integrations` when their capabilities are implemented.
The native preparation branch is `prep`. Stored historical branches retain
their existing data.

## Native Kitchen layer

The [native Kitchen layer](nuxt.config.ts) is consumed as `fireux-kitchens/layer`
by [Misebox](../../../projects/misebox/misebox-app/README.md) and the
[Bären Tenant preview](../../../projects/misebox/baeren-ringgenberg/native/README.md).
Its server routes provide authenticated collection and Detail for
authorized Kitchens.
Misebox uses the default `runtimeConfig.kitchen` scope of `owned`. A deployment
with `scope: 'designated'` must set a valid Kitchen document `id` in its private
runtime config. The server read boundaries restrict collection and detail to
that document. Misebox merges directly assigned Kitchens and Kitchens available
through verified membership-bound grants.
[`useKitchen(id)`](entities/Kitchen/composables/useKitchen.ts) acquires one
authorized Kitchen and exposes `detail: { data, status, error }`.
The Misebox Workspace home uses `detail.editName()` to save name edits through
the authorized Kitchen update route. After the Detail scope check, a native
Firestore listener supplies the canonical Kitchen fields. The Detail scope
check supplies capability flags, and the Workspace header and Detail card
consume the same acquired Kitchen.
[`useKitchenWorkspace()`](entities/Kitchen/composables/useKitchenWorkspace.ts)
uses the primary or first Kitchen reference in AppUser `myWorkspaces` for the Kitchen ID and exposes
Kitchen Detail on demand.
The [Kitchen directory](../../../projects/misebox/misebox-app/app/pages/kitchens/index.vue)
and earlier Service setup views still require consumer alignment.

[`useKitchenItemWorkspace()`](entities/Kitchen/records/Item/composables/useKitchenItemWorkspace.ts)
scopes Item Collection, Detail and editing to the selected Kitchen. After a
save it updates the acquired Detail with the server response and clears the
Item Collection cache for that account and Kitchen.
The native [Item readers](entities/Kitchen/records/Item/server/read.ts) use the Kitchen
document path to scope a sellable. Menus, Services, Recipes, Ingredients,
and Preparations are optional relationships. `KitchenItem` narrows the shared
[Item contract](../../core/fireux-core/entities/Item/shared/item.ts) to food, drink and
merchandise. Firestore document IDs supply identity. The extension supplies
[KitchenItemCollection](entities/Kitchen/records/Item/components/Collection.vue) and
[KitchenItemForm](entities/Kitchen/records/Item/components/Form.vue). The consuming
App supplies Detail composition.

Item Collection reads the Kitchen's `items` records. The existing Item Detail
reader also has a read-only `dishes` fallback. Item readers accept an existing
HTTPS image URL without embedded credentials and return an empty string for
unusable images.

The Workspace Collection searches the acquired Items by name and description
and filters by classification and availability. Its Pill and Card views use
the same Core presentations as the Item Detail previews.

[Create](entities/Kitchen/records/Item/server/create.ts) and
[Update](entities/Kitchen/records/Item/server/update.ts) use the shared
[Kitchen acquisition](entities/Kitchen/server/require-read.ts) and recheck
[management authority](entities/Kitchen/server/access.ts) inside their transactions.
The Workspace Item Detail lets authorised managers edit name, description,
classification and availability for native Items. The availability switch
and form use the same guarded update. Missing `available` means available.
The native public Menu and Collection consult canonical Item availability
without changing Menu placements. Collection rechecks availability when an
order is submitted. Item creation, image editing and price editing are outside
this Workspace surface. The handlers validate paired price and currency when
supplied directly.
## Service acquisition

The [Service Catalogue route](<server/api/kitchen/[id]/services.get.ts>) uses the
existing Misebox Kitchen authorization and reads saved Services from the
Kitchen's `offerings` collection. It returns the fields used by the catalogue
and the names of linked Menus from the same Kitchen. An empty collection
leaves all catalogue capabilities unconfigured.

## Collection service

Kitchen owns the [Collection setup](entities/Kitchen/records/Service/server/collection.ts)
in its `offerings` collection. The owner-scoped command validates linked Menus within the same Kitchen. The guest projection only
exposes names and live Menu links for an enabled Collection. Native Collection
settings remain readable while saving is paused. See the
[Misebox customer entrance](../../../projects/misebox/misebox-app/README.md#collection-service).

## Runtime retirement

The Kitchen Entity and Workspace composables live in
[`entities/Kitchen/`](entities/Kitchen/). The former Kitchen runtime, its routes, and the legacy module and layer
registrations are retired and available in Git history. The package still contains separate Menu, Ingredient, and User
runtime code from earlier implementations.

## Workspace Kitchen and Items

Use the native reference above for current Kitchen management. The
[Item and Service source review](../../../docs/audits/2026-11-29-misebox-item-and-service-review.md)
records earlier consumers and compatibility evidence. It does not authorize
a migration, deployment, or access change.
