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
[Item contract](../../core/fireux-core/shared/Item/item.ts) to food, drink and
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

## App ordering configuration

Apps opt into supported ordering channels through the native module tuple:

```ts
;['fireux-kitchens', { ordering: { channels: ['pos', 'kiosk', 'website'] } }]
```

`src/config/module/runtime-config.ts` validates and projects this to the existing
`public.ordering` contract. Omission enables no channels. Kitchen command authority,
service readiness and publication policy remain separate checks.

## Historical Kitchen runtime

Kitchen implementation lives in `src/runtime/kitchen/` beneath technical roles:
`components`, `composables`, `models`, `server`, `utils`, and the consumed `demo`
and `tools` roles. Conventional Nuxt entrypoints remain at the runtime root.
There is no aggregate `useKitchen` CRUD facade or supported root Delete action.

The Kitchen application model exposes owned data directly. A capability's
canonical type lives in its owner's `models/`. Use `records/` for
record-specific implementation when it has a distinct responsibility. Keep
readers and actions in `composables/`, trusted commands and persistence in
`server/`, presentation in `components/`, and pure helpers in `utils/`.
The Misebox sidebar supplies the inventory for the flat model's optional
slots. Readers supply each capability's data when implemented. View slots may
be derived, and a slot does not define a Firestore field or collection.

- The [Kitchen application model](src/runtime/kitchen/models/kitchen.model.ts)
  requires `id`, `name` and `items`. The [root reader](src/runtime/kitchen/utils/read-kitchen-document.ts)
  gets the ID from the document path. A name-only Kitchen stores `name`.
- [Item model](src/runtime/kitchen/models/item.model.ts) retains its own
  identity and is loaded from `kitchens/{kitchenId}/items/{itemId}`.
  The Kitchen never stores its Item array in the document.

## Identity & brand

The [trusted update](src/runtime/kitchen/server/identity/update.ts) checks the App
membership and Kitchen grant in the write transaction. It checks flat and
legacy slugs in the shared Kitchen URL namespace. Renaming leaves the slug
intact. A Place link refers to an existing Place and does not update it.

Context remains internal. The flat public summary requires an explicit active
status, public visibility and a slug. Existing directory and detail reads
enforce visibility. The flat summary is available for the later Public Kitchen
implementation.

### Reset boundaries

The reset covers Kitchen creation, identification and Items CRUD. La Tap Bern's
Items have been copied into `items`. The existing `dishes` data is retained.
Other Kitchens need their own migration decision.
The root reader projects only the required fields. Place-backed identity
workflows, Menus and
publication, Services, Orders, and Tables still depend
on parts of the former model or path and require separate alignment. The
restricted Firestore Rules changes are local source for emulator verification.

## Ownership and execution

Kitchen owns its root and its domain access record bound to current App membership.
Place owns venue identity. AppUser owns App membership; it carries no Kitchen
index or primary selection. Team is a roster and does not grant access by inference.

[Kitchen access](src/runtime/kitchen/composables/useKitchenAccess.ts) waits for
Firebase Auth, the current AppUser membership and its Kitchen grants. It resolves
independently of `/api/app/status`.

Protected writes use named trusted server commands, including single-record
updates. Browser adapters capture the submitted values and original scope before
credentials; the server validates authority and invariants. Compound workflows
own their transaction boundaries and explicit non-atomic effects. Development
Rules policy is separate from these application commands.

UI and agent action entrances invoke the same named domain outcomes. Formal agent
metadata exists only where an actual agent consumer needs it. Services are named
server workflows; they do not require a separate universal folder or registry.
Existing Kitchen business service records are distinct from this architectural term.

Committed changes reach UI through live readers. Do not patch copied collections,
poll or refresh to simulate this. Public readers retain their own visibility rules.

## Verification

Inspect the owning reader/command, endpoint, actual consumers and nearest working
sibling. Run relevant source-owned tests under `src/test`, owning types and an
affected App prepare/build when discovery changes. Runtime TypeScript imports are
extensionless; Node-only tests may use an extension resolver. `pnpm --dir packages/extensions/fireux-kitchens test:spine`
runs the focused Entity/Workspace checks with Core's existing TypeScript resolver.
Finish with `git diff --check`. The old `scripts/` guards and `pnpm guard` are retired.

See `docs/concepts/workspace.md` for the current foundation boundary.
Capability internals are a separate stage, not certified by this landing map.

## Menu document review

The Kitchen keeps source uploads, the Menu review draft, and the confirmation
command. The [AI extension](../fireux-ai/README.md#document-processing)
processes selected sources. Keep failures per source visible. Interpreted
prices, language copies, and media candidates require the domain's review and
confirmation. Processing does not silently update a published Menu.

The canonical Menu owns Default content. Aligned extracted language copies
use Sproochli's host-local translation storage after confirmation. Optional
extras and required variants remain distinct. See the [Menu family](../../../docs/concepts/family-menu.md).

## Workspace Kitchen and Items

The [Kitchen collection](src/runtime/kitchen/composables/useKitchenCollection.ts)
lists only granted Kitchen roots. Older documents can use their stored
`identity.name` or a same-ID Place name as a display fallback. A missing or
failed Place read leaves the Kitchen accessible under its document ID.

Item writes retain the protected create, update and delete commands. Delete checks stored references.

The [Item model](src/runtime/kitchen/models/item.model.ts) owns identity, food or
drink kind, and selling terms on the same document. A name-only Item is valid.
Priced terms use an explicit `currency_code`. A fixed-price Item stores `price`.
A full-price group stores prices on its options, and the starting price is
derived from them. Extras add to the base or selected price. The Item reader
keeps identity usable if older selling data cannot be parsed. Menu placements
continue to reference the Item through the existing contract.

## Authorized Kitchen detail

An App passes the requested Kitchen ID to
[`useAuthorizedKitchenRead`](src/runtime/kitchen/composables/useAuthorizedKitchenRead.ts).
Kitchens resolves the current membership grant before opening the exact document.
The reader distinguishes pending, denied, missing, failed and ready results.
The route supplies identity and Workspace presents the result.
