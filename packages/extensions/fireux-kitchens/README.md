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
`id`. The root stores `name`, `description` and the verified `owner_id`. Creation
stores an empty description when the operator leaves it blank. Slug, operating
currency, visibility, operational context and Place reference are optional.
Authenticated reads project permitted fields and keep operational context and
ownership out of the directory payload. The historical reader retains its
existing authorization and identity fallbacks. The Kitchen Detail editor
submits only the changed name, description, slug, currency or visibility.
Detail offers editing when its protected response reports availability.
Saving requires the Misebox provisioning emulator and verified document
ownership inside the update transaction. A successful save updates the
acquired Detail record with the fields returned by the server.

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
[Menu management writes](server/menu/manage.ts) use the Kitchen owner-only development
emulator gate and act on a flat ordered list. Removing a placement leaves the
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
It provides authenticated collection and detail for User-owned Kitchens.
The Kitchen layer owns [`useKitchenSelection`](app/Kitchen/composables/useKitchenSelection.ts).
Misebox activates its account-scoped persistence at the App root for
`/workspace` and checks the selected ID against the authorized collection.
Misebox uses the default `runtimeConfig.kitchen` scope of `owned`. A deployment
with `scope: 'designated'` must set a valid Kitchen document `id` in its private
runtime config. The server read boundaries restrict collection and detail to
that document. Native readers require ownership. The original Misebox target
requires a verified Kitchen association for the current App membership.
Invalid scope configurations fail closed. The native create endpoint remains exclusive to the Misebox
development emulator with the owned scope. Local read-only Misebox inspection
uses the existing account-scoped Kitchen IDs and the same authorization for
Overview, Items, Menus and Services. The historical binding is isolated in
[the Misebox inspection reader](server/kitchen/misebox-inspection.ts).
[`useKitchen()`](app/Kitchen/composables/useKitchen.ts) acquires the
authorized collection and owns its create command. `useKitchen({ id })`
acquires the exact Kitchen, owns its update command and exposes
`capabilities.items`. [`useKitchenWorkspace(id)`](app/Kitchen/composables/useKitchenWorkspace.ts)
reuses that contract. Its [Items capability](app/Kitchen/records/Item/kitchenItemCapability.ts)
starts acquisition only when a consuming screen calls `collection()` or
`detail(itemId)`. The exact Item operation returns the existing update command.
The native Menu routes render
[KitchenMenuCollection](app/Menu/components/Collection.vue).
Use the
[Workspace convention](../../../docs/concepts/workspace.md) alongside its
Project counterpart.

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
embedded credentials and return an empty string for unusable images. Native
Item creation and editing accept identity fields from the form. The separate
[historical image command](src/runtime/kitchen/server/items/image.ts) owns
authorized Firebase Storage uploads in the legacy runtime.

[Create](server/kitchen/records/item/create.ts) and
[Update](server/kitchen/records/item/update.ts) use the shared Kitchen
[development write gate](server/kitchen/development-write.ts) and check
[Kitchen ownership](server/kitchen/require-owner.ts) inside their transactions.
The Items capability exposes creation from `collection()` and updates from
`detail(itemId)`. Creation requires a name. Workspace identity edits preserve
recorded prices, currency and choices. The retained emulator handlers still
validate paired price and currency when supplied directly. In the explicitly
enabled Misebox provisioning emulator, VueFire listens to the canonical Item
document and collection. The Nitro read path refreshes the active reader and
invalidates cached Collection data after a write.
The historical Menu and ordering runtime retains its
[choice rules](src/runtime/kitchen/utils/item-choices.ts) and its own authoring.

The following sections describe the historical Kitchen module and
`fireux-kitchens/legacy-layer`, including their data contracts and consumers.
The historical `/kitchens/create` route now displays a placeholder for
Place-backed directory contribution. Native Misebox Kitchen creation continues
through its Workspace entrance and the existing development write boundary.

## Collection service

Kitchen owns the [Collection setup](server/kitchen/records/service/collection.ts)
in its `offerings` collection. The owner-scoped native emulator command
validates linked Menus within the same Kitchen. The guest projection only
exposes names and live Menu links for an enabled Collection. Existing
Offering inspection remains available. See the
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
