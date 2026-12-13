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

The [Kitchen MVP contract](entities/Kitchen/server/kitchen.model.ts) requires a
name, description and visibility. Acquisition treats missing visibility as
private. Currency is optional until Menu pricing
needs it. Firestore supplies the ID through the document path. Workspace
creation writes an empty description and `visible: false` with the typed
Misebox AppUser reference in one transaction. Workspace access comes from
that reference. Publication slugs, branding, Place links, assignments and
audit metadata sit outside the active Kitchen contract. Existing stored
fields are preserved.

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
that document. The verified caller’s Misebox AppUser at
`apps/misebox-app/users/{uid}` must contain the exact `{ type: 'kitchen', id }`
in `myWorkspaces` for Collection, Detail and updates. The server owns the
array and rechecks the reference in write transactions. The authored
Firestore Rules use the same relationship for direct reads. Kitchen root
writes go through trusted Nitro operations.
[`useKitchen(id)`](entities/Kitchen/composables/useKitchen.ts) acquires one
authorized Kitchen and exposes `data`, `status`, `error` and `update(changes)`.
After Nitro checks the Kitchen scope, VueFire supplies live Kitchen data.
The canonical Workspace editor saves name, description and currency on blur and visibility on
toggle through the authorized Kitchen update route. A configured currency is read-only.
[`useKitchenWorkspace()`](entities/Kitchen/composables/useKitchenWorkspace.ts)
uses the first Kitchen reference in AppUser `myWorkspaces` and exposes
Kitchen Detail on demand. An empty array creates and acquires a Kitchen.
The [Kitchen directory](../../../projects/misebox/misebox-app/app/pages/kitchens/index.vue)
still requires consumer alignment.

The Kitchen Item catalogue stores a name and description under
`kitchens/{id}/items/{itemId}`. Firestore supplies the Item ID. The Workspace
can list, acquire, create and update native Items. Creation and updates
recheck the Kitchen reference in their transactions. Updates patch the
submitted fields and preserve stored data outside the catalogue contract.

Menu placement from Items and public Menu acquisition are paused pending
Menu alignment. Existing Menu placements remain stored.

## Development order

Develop Kitchen → Items → Menus. Service and Order workflows are deferred.
The [Menu family map](../../../docs/concepts/family-menu.md#catalogue-and-order-dependency-direction)
records their future responsibilities. The plain published Menu remains
independent of Services.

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
