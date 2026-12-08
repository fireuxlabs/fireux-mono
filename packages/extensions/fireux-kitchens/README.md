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

The [Kitchen contract](server/kitchen/kitchen.model.ts) uses a generated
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
The [authority check](server/kitchen/access.ts) gates management on a direct
Manager assignment or a Dev membership with a valid grant to that Kitchen.
Owners, Operators and currently granted members can read the Kitchens in their
authorized scope. Manager operations still require the Misebox Workspace App.

[Menu](shared/Menu/menu.model.ts) is an entity with Kitchen-scoped storage.
[KitchenItem](shared/Kitchen/records/Item/item.model.ts) is a Kitchen-owned
record. Their current branches are `kitchens/{kitchenId}/menus` and
`kitchens/{kitchenId}/items`. A private draft has ordered
[MenuItem placements](shared/Menu/records/Item/item.model.ts) referencing
KitchenItems. The packet price is the Menu's base selling price. The Kitchen
supplies the operating currency. A draft may have unpriced placements and
requires a valid Kitchen currency to set a price. In this slice a Kitchen can
set its currency once. [Native Menu reads](server/menu/read.ts) retain the
historical format and publication status projection.
The Workspace Menus capability uses [`useMenu()`](app/Menu/composables/useMenu.ts).
[Menu management writes](server/menu/manage.ts) require an authorized write target and Kitchen ownership and act on a flat ordered list. Removing a placement leaves the
KitchenItem intact. Publication toggles visibility on the same Menu document.
The [public reader](server/menu/public.ts) projects only published native Menus
and their MenuItem selling amounts in Kitchen currency.

The native layer follows the [entity-first placement convention](../../../docs/concepts/runtime-filesystem.md).
Kitchen and Menu have separate source roots within each runtime that owns code.

Future branches use `offerings`, `orders`, `ingredients`, `recipes`, `prep`,
`stations`, `team` and `integrations` when their capabilities are implemented.
The native preparation branch is `prep`. Preserve historical `prep-items` paths
and consumers until that capability is reviewed.

## Native Kitchen layer

The [native Kitchen layer](nuxt.config.ts) is consumed as `fireux-kitchens/layer`
by [Misebox](../../../projects/misebox/misebox-app/README.md) and the
[Bären Tenant preview](../../../projects/misebox/baeren-ringgenberg/native/README.md).
It provides authenticated collection and detail for authorized Kitchens.
Kitchen CRUD stays in `useKitchen()`.
The [Misebox Kitchen directory](../../../projects/misebox/misebox-app/app/pages/kitchens/index.vue)
consumes the authorized Kitchen collection.
Misebox uses the default `runtimeConfig.kitchen` scope of `owned`. A deployment
with `scope: 'designated'` must set a valid Kitchen document `id` in its private
runtime config. The server read boundaries restrict collection and detail to
that document. Misebox merges directly assigned Kitchens and Kitchens available
through verified membership-bound grants.
[`useKitchen()`](app/Kitchen/composables/useKitchen.ts) acquires the
authorized collection. `useKitchen({ id })` acquires the exact Kitchen and exposes
`capabilities.items`. Its [Items capability](app/Kitchen/records/Item/kitchenItemCapability.ts)
starts acquisition only when a consuming screen calls `collection()` or
`detail(itemId)`.
The native Menu routes render
[KitchenMenuCollection](app/Menu/components/Collection.vue).
[`useKitchenWorkspace()`](app/Kitchen/composables/useKitchenWorkspace.ts)
composes the shared Workspace identity with the authorized Kitchen collection
from `useKitchen()`.

The native [Item readers](server/kitchen/records/item/read.ts) use the Kitchen
document path to scope a sellable. Menus, Services, Recipes, Ingredients,
and Preparations are optional relationships. `KitchenItem` narrows the shared
[Item contract](../../core/fireux-core/entities/Item/shared/item.ts) to food, drink and
merchandise. Firestore document IDs supply identity. The extension supplies
[KitchenItemCollection](app/Kitchen/records/Item/components/Collection.vue) and
[KitchenItemForm](app/Kitchen/records/Item/components/Form.vue). The consuming
App supplies Detail composition.

The native readers project basic price and currency from `items` and the
read-only `dishes` fallback. They accept an existing HTTPS image URL without
embedded credentials and return an empty string for unusable images. The separate
[historical image command](src/runtime/kitchen/server/items/image.ts) owns
authorized Firebase Storage uploads in the legacy runtime.

[Create](server/kitchen/records/item/create.ts) and
[Update](server/kitchen/records/item/update.ts) use the shared
[Kitchen acquisition](server/kitchen/require-read.ts) and recheck
[management authority](server/kitchen/access.ts) inside their transactions.
The Item capability reads through the authorized Nitro routes. Item creation
and editing are paused in the native UI. The retained handlers validate paired
price and currency when supplied directly.
The historical Menu and ordering runtime retains its
[choice rules](src/runtime/kitchen/utils/item-choices.ts) and its own authoring.

The following sections describe the historical Kitchen module and
`fireux-kitchens/legacy-layer`, including their data contracts and consumers.
The historical `/kitchens/create` route now displays a placeholder for
Place-backed directory contribution.

## Collection service

Kitchen owns the [Collection setup](server/kitchen/records/service/collection.ts)
in its `offerings` collection. The owner-scoped command validates linked Menus within the same Kitchen. The guest projection only
exposes names and live Menu links for an enabled Collection. Native Collection
settings remain readable while saving is paused. See the
[Misebox customer entrance](../../../projects/misebox/misebox-app/README.md#collection-service).

## App ordering configuration

Apps opt into supported ordering channels through the native module tuple:

```ts
;['fireux-kitchens', { ordering: { channels: ['pos', 'kiosk', 'website'] } }]
```

`src/config/module/runtime-config.ts` validates and projects this to the existing
`public.ordering` contract. Omission enables no channels. Kitchen command authority,
service readiness and publication policy remain separate checks.

## Historical Kitchen runtime

For a maintained `fireux-kitchens/legacy-layer` consumer, trace its actual
registration and routes from the owning App. The
[retained runtime configuration](src/runtime/nuxt.config.ts) establishes what
loads. The [Menu and Order boundary](../../../docs/concepts/menu-ordering.md)
and [Order fulfilment map](../../../docs/concepts/order-processing-kitchen-fulfilment.md)
route those workflows. Operator grants, publication, and production Rules
retain their target-specific authority.

## Workspace Kitchen and Items

Use the native reference above for current Kitchen management. The
[Item and Service source review](../../../docs/audits/2026-11-29-misebox-item-and-service-review.md)
records earlier consumers and compatibility evidence. It does not authorize
a migration, deployment, or access change.
