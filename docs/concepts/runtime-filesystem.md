<!-- docs/concepts/runtime-filesystem.md -->
# Runtime ownership

Role: implementation map for the [FireUX spine](fireux.md#active-spine)

FireUX colocates domain implementation in `entities/<Entity>/`. Nuxt owns
application infrastructure under `app/`, generic shared infrastructure under
`shared/`, and Nitro entry points and infrastructure under `server/`. Auth
belongs to the native spine. Core and the Workspace Entities listed below
use this layout at the root of their owning package. Native Apps extend
their Ecosystem's `./nuxt` entry. The [Ecosystem](../../packages/ecosystem/fireux-fireux/nuxt.config.ts)
extends [Core](../../packages/core/fireux-core/nuxt.config.ts) and supplies its private ID.
Core registers Nuxt UI and common CSS. Apps may replace the inherited
[app.vue](../../packages/core/fireux-core/app/app.vue) while keeping those styles.

Nuxt resolves layers in descending priority. Workspace Apps list the Entity
layer and [Workspace](../../packages/extensions/fireux-workspace/nuxt.config.ts)
before the Ecosystem. [Blank](../../projects/fireux/fireux-blank/nuxt.config.ts)
needs only its Ecosystem. Use `fireux-docs/library` for the
separate development documentation layer.

## Native entrypoints and domain owners

| Responsibility | Entity placement | Registration |
| --- | --- | --- |
| Vue presentation and acquisition | `components/` and `composables/` | Use native `components` and `imports.dirs` in the owning layer's `nuxt.config.ts`. |
| Runtime-neutral domain contracts | `shared/` | Import explicitly and export a package path for external consumers. |
| Trusted operations and storage models | `server/` | Native handlers in `server/api/` or `server/routes/` import the operations. |

Within an owning layer, use these roots for the reference domains.

```text
fireux-core/entities/AppUser/
fireux-clients/entities/Client/
fireux-projects/entities/Project/
fireux-properties/entities/Property/
fireux-portfolios/entities/Portfolio/
fireux-kitchens/entities/Kitchen/
fireux-kitchens/entities/Item/
fireux-kitchens/entities/Menu/
```

Keep system-wide assets in `app/assets/`. An Entity can keep assets it owns
in `entities/<Entity>/assets/` when needed.

Create directories only for responsibilities the Entity has. Include colocated
files in the applicable Nuxt TypeScript projects. Resolve Entity paths relative
to the layer config. Register each component directory with its owner prefix
and discover composables from Entity composable directories. Use native Nuxt
discovery for pages, layouts and middleware in the owning layer or App. Preserve
Vue, shared and Nitro import boundaries independently of filesystem placement.
Database nesting, navigation and source ownership can differ.

For required single-segment page IDs, use `definePageMeta({ props: true })`
and declare the matching string props with `defineProps`. Forward them directly.
Nuxt keys pages by the matched path with parameters by default. Keep separate
keys for state that must reset independently, such as a change of account.
Handle query values, optional and repeating parameters according to their
actual shapes. Server handlers still validate IDs and authorise access.

Layer discovery must be reproducible from committed files. When a layer
uses an optional `app/` alongside other source trees, declare `srcDir: 'app'`
explicitly, as in [Kitchens](../../packages/extensions/fireux-kitchens/nuxt.config.ts).
Otherwise Nuxt can fall back to the package root and include unrelated
source in the client TypeScript project. Verify the generated includes
and native discovery from a clean checkout.

## Persisted Entity models

For domain-specific models use a PascalCase type and kebab-case `<name>.model.ts`
within the owning Entity. Place server-only persistence models in `server/`
and contracts genuinely consumed on both sides
in `shared/` (for example `item.model.ts`). Keep one declaration per shape.
Do not move models for symmetry. Firestore paths supply document IDs.

Workspace Entities keep `name` and `description` at root. Each capability,
including `identity`, owns its optional configuration and defaults. First creation omits capability maps. Follow the
[repository naming convention](fireux.md#naming) for new fields. Where
applicable, use `shortName`, `slug`, `logoImage`, `imageUrl`, `tagline` and
`context`. Use `ownerId`, `managerId` and `operatorIds` for roles. Name
relationships after the referenced subject, with `Id` for one reference
and `Ids` for many, such as `itemId` and `itemIds`. Use `active` and `visible`
where relevant and native Firestore timestamps for `createdAt` and `updatedAt`.

Existing models can still use fields such as `owner_id` and `created_at`.
Follow the deployed contract until its migration. Preserve audit authorship
and domain lifecycle distinctions when migrating stored fields.

[AppUser participation](../../packages/core/fireux-core/entities/AppUser/server/read.ts)
is identified by the App ID and UID in the document path.

Client, Project, Property and Portfolio own their name and description models.
Their server operations reuse [field validation](../../packages/extensions/fireux-workspace/shared/entity.ts).
[Supplier](../../packages/extensions/fireux-suppliers/entities/Supplier/server/supplier.model.ts)
and [Business](../../packages/extensions/fireux-businesses/entities/Business/server/business.model.ts)
define their persisted fields in their Entity's `server/` directory.
[Kitchen](../../packages/extensions/fireux-kitchens/entities/Kitchen/shared/kitchen.model.ts)
owns its identity, Menu preferences and catalogue scope.
The [Kitchen reader](../../packages/extensions/fireux-kitchens/entities/Kitchen/server/read.ts)
supplies Kitchen-wide Menu defaults independently of Menu records and operations.

Follow the [Canon](fireux.md#model-driven-file-organisation) when splitting
operations or contracts. For example, a split update lives under the owner's
`server/update/`. A separate mutation contract used by both client and server
belongs in `shared/<name>.command.ts`. Keep server-only types in `server/`.

See [server acquisition](fireux.md#server-acquisition) for reader conventions.

## Resource routes

The Kitchens layer implements these [resource routes](fireux.md#nitro-routes).

```text
server/api/menu/[id].get.ts
server/api/kitchen/[id]/
├── items/
│   ├── index.get.ts
│   ├── index.post.ts
│   ├── [itemId].get.ts
│   ├── [itemId].patch.ts
│   └── [itemId].delete.ts
├── menu-import.post.ts
└── menus/
    ├── index.get.ts
    ├── index.post.ts
    ├── [menuId].get.ts
    ├── [menuId].patch.ts
    └── [menuId].delete.ts
```

For example, GET and POST share `/api/kitchen/:id/items`. GET, PATCH and DELETE
share `/api/kitchen/:id/items/:itemId`. [Deletion is denied](entities.md#entity-operations).

## Reference capability

Trace [Menu](family-menu.md#native-menu-contract) from entrance to persistence.
These paths illustrate ownership. Other capabilities need only the parts they use.

- [Menu Studio](../../projects/misebox/misebox-app/app/pages/menus/index.vue)
  and [Workspace](../../projects/misebox/misebox-app/app/pages/workspace/menus/index.vue)
  compose the same operations. Misebox owns [Studio content and discovery](../../projects/misebox/misebox-app/app/components/MenuStudio/)
  and [destinations](../../projects/misebox/misebox-app/app/utils/menuLinks.ts).
- In [Kitchens](../../packages/extensions/fireux-kitchens/entities/),
  `Kitchen/`, `Item/` and `Menu/` are siblings. Kitchen owns `Workspace/Currency.vue` and
  `Workspace/MenuSettings.vue`. Item owns catalogue identity, availability and
  [input validation](../../packages/extensions/fireux-kitchens/entities/Item/server/input.ts).
  Menu owns offerings. The discovery prefixes remain `KitchenItem` and `KitchenMenu`.
  [useKitchenWorkspace](../../packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts)
  supplies the selected scope to the domain composables.
- [useItem(kitchenId)](../../packages/extensions/fireux-kitchens/entities/Item/composables/useItem.ts)
  exposes `read()` and `read(id)` for reads. Call `create(fields)`
  or `update(id, changes)` directly. The composable cancels writes on scope
  changes and applies a saved Item to any open catalogue and Item Detail.
- In [Menu components](../../packages/extensions/fireux-kitchens/entities/Menu/components/),
  `Collection` lists Menus and exposes publication actions. `Create` combines
  `Form` with optional `Import` without waiting for the list. Both
  entrances use `Detail`, where `Sections` arranges each `Offering`,
  `OfferingForm` edits commercial terms, `ItemPicker` selects catalogue
  Items and `Publishing` presents publication actions.
- [useMenu().read(id)](../../packages/extensions/fireux-kitchens/entities/Menu/composables/useMenu.ts)
  resolves a Menu by ID. Only an authorised editor acquires its Kitchen
  and catalogue. Workspace adds its current Kitchen as a constraint.
  Use `addItem(itemId)` for a catalogue Item or `createItem(fields)` to create
  the Item and its Offering together in one Menu transaction.
- [useMenu](../../packages/extensions/fireux-kitchens/entities/Menu/composables/useMenu.ts)
  lists Menus for a Kitchen, creates and imports them, and sends scoped commands.
  [Menu server operations](../../packages/extensions/fireux-kitchens/entities/Menu/server/)
  read and validate data and recheck Kitchen authority for transactional writes.
  The [public reader](../../packages/extensions/fireux-kitchens/entities/Menu/server/public.ts)
  supplies the customer projection.

## Other source locations

[Core](../../packages/core/fireux-core/README.md) owns App admission and AppUser.
[Workspace](workspace.md) supplies the parent page, Overview, dashboard layout
and reference checks. See the [Entity family](entities.md#workspace-entity-family)
for the five domains. [Product](../../packages/extensions/fireux-products/entities/Product/),
[Supplier](../../packages/extensions/fireux-suppliers/entities/Supplier/) and
[Business](../../packages/extensions/fireux-businesses/entities/Business/)
have their own layer registrations. [Shift](../../packages/extensions/fireux-kitchens/entities/Kitchen/records/Shift/)
retains its earlier location. Historical layouts and studies explain existing
consumers without setting conventions for new capabilities.
Service design remains open. Keep reusable contracts and authority in their
domain even when an App supplies the experience.

## Domain component surfaces

Use the discovery prefix plus a responsibility filename, such as
`KitchenItemForm` from `Item/components/Form.vue`.

| File | Responsibility |
| --- | --- |
| `Collection.vue` | Collection experience |
| `Detail.vue` | Individual object experience |
| `Card.vue` | Compact representation of supplied data |
| `Form.vue` | Reusable editable fields, draft and interaction |
| `Create.vue`, `Edit.vue` | Independent creation or editing workflows where justified |

Keep specialised components for distinct work, such as Menu publishing.
Each Workspace App selects its Entity type through `app.workspace`.
The shared layout reads identity from the domain’s `useXWorkspace.ts`.
Pages opt into [shared Workspace navigation](../../packages/extensions/fireux-workspace/README.md)
through route metadata.
Extract for a coherent interaction and avoid forwarding-only components.
