<!-- docs/concepts/runtime-filesystem.md -->
# Runtime ownership

Updated: 2026-12-15
Role: implementation map for the [FireUX spine](fireux.md#active-spine)

FireUX colocates domain implementation in `entities/<Entity>/`. Nuxt owns
application infrastructure under `app/`, generic shared infrastructure under
`shared/`, and Nitro entry points and infrastructure under `server/`. Auth
belongs to the native spine. Core and the Workspace Entities listed below
use this layout at the root of their owning package. Workspace Apps extend
their chosen Entity layer followed by [Workspace](../../packages/extensions/fireux-workspace/nuxt.config.ts),
which extends Core. Nuxt resolves these layers in descending priority.
Apps without Workspace can extend Core directly. Each layer exposes
`nuxt.config.ts` at its package root. Use `fireux-docs/library` for the
separate development documentation layer.

## Native entrypoints and domain owners

| Responsibility | Entity placement | Registration |
| --- | --- | --- |
| Vue presentation and acquisition | `components/` and `composables/` | Use native `components` and `imports.dirs` in the owning layer's `nuxt.config.ts`. |
| Runtime-neutral domain contracts | `shared/` | Import explicitly and export a package path for external consumers. |
| Trusted operations and storage models | `server/` | Native handlers in `server/api/` or `server/routes/` import the operations. |
| Owned records | `records/<Record>/` | Apply the same placement within the Record where needed. |

Within an owning layer, use these roots for the reference domains.

```text
fireux-core/entities/AppUser/
fireux-agencies/entities/Agency/
fireux-projects/entities/Project/
fireux-properties/entities/Property/
fireux-portfolios/entities/Portfolio/
fireux-kitchens/entities/Kitchen/
fireux-kitchens/entities/Kitchen/records/Item/
fireux-kitchens/entities/Kitchen/records/Shift/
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

Layer discovery must be reproducible from committed files. When a layer
uses an optional `app/` alongside other source trees, declare `srcDir: 'app'`
explicitly, as in [Kitchens](../../packages/extensions/fireux-kitchens/nuxt.config.ts).
Otherwise Nuxt can fall back to the package root and include unrelated
source in the client TypeScript project. Verify the generated includes
and native discovery from a clean checkout.

## Persisted Entity models

Use a PascalCase domain type and kebab-case `<name>.model.ts` within its
Entity or Record. Place server-only persistence models in `server/` (for
example `project.model.ts`) and contracts genuinely consumed on both sides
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

[AppUser](../../packages/core/fireux-core/entities/AppUser/shared/app-user.model.ts)
defines the shared participation identity derived from the document path.

[Agency](../../packages/extensions/fireux-agencies/entities/Agency/server/agency.model.ts),
[Project](../../packages/extensions/fireux-projects/entities/Project/server/project.model.ts),
[Property](../../packages/extensions/fireux-properties/entities/Property/server/property.model.ts),
[Portfolio](../../packages/extensions/fireux-portfolios/entities/Portfolio/server/portfolio.model.ts),
[Supplier](../../packages/extensions/fireux-suppliers/entities/Supplier/server/supplier.model.ts)
and [Business](../../packages/extensions/fireux-businesses/entities/Business/server/business.model.ts)
define their persisted fields in their Entity's `server/` directory.
[Kitchen](../../packages/extensions/fireux-kitchens/entities/Kitchen/shared/kitchen.model.ts)
shares its model between trusted operations and the client.

Follow the [Canon](fireux.md#model-driven-file-organisation) when splitting
operations or contracts. For example, a split update lives under the owner's
`server/update/`. A separate mutation contract used by both client and server
belongs in `shared/<name>.command.ts`. Keep server-only types in `server/`.

See [server acquisition](fireux.md#server-acquisition) for reader conventions.

## Resource routes

The Kitchens layer implements these [resource routes](fireux.md#nitro-routes).

```text
server/api/kitchen/[id]/
├── items/
│   ├── index.get.ts
│   ├── index.post.ts
│   ├── [itemId].get.ts
│   └── [itemId].patch.ts
└── menus/
    ├── index.get.ts
    ├── [menuId].get.ts
    └── [menuId].patch.ts
```

For example, GET and POST share `/api/kitchen/:id/items`. GET and PATCH
share `/api/kitchen/:id/items/:itemId`.

## Native references

Current source locations demonstrate ownership. Their APIs and client
signatures are at different stages of [alignment](../roadmaps/fireux-priorities.md#working-sequence).

- Core keeps the [App admission check](../../packages/core/fireux-core/entities/App/server/read.ts)
  under `entities/App/server/`. The [AppWordmark](../../packages/core/fireux-core/app/components/App/Wordmark.vue)
  is native App infrastructure. [AppUser](../../packages/core/fireux-core/entities/AppUser/)
  owns its domain code under `entities/`.
- [Project](../../packages/extensions/fireux-projects/entities/Project/),
  [Property](../../packages/extensions/fireux-properties/entities/Property/),
  [Portfolio](../../packages/extensions/fireux-portfolios/entities/Portfolio/)
  and [Kitchen](../../packages/extensions/fireux-kitchens/entities/Kitchen/)
  colocate presentation, acquisition, models and trusted operations under
  their Entity owners.
  [Product](../../packages/extensions/fireux-products/app/Product/) uses
  owner-first placement in its native layer.
- [Supplier](../../packages/extensions/fireux-suppliers/entities/Supplier/) and
  [Business](../../packages/extensions/fireux-businesses/entities/Business/)
  register Entity components and composables through their native layer configs.
  Pages and API entry points live in `app/pages/` and `server/api/`. Their Entity
  directories own presentation, acquisition, shared contracts, and server operations.

- [Core Item](../../packages/core/fireux-core/entities/Item/components/) keeps
  Pill, Card and Detail together. The [shared Item contract](../../packages/core/fireux-core/entities/Item/shared/item.ts)
  is available as `fireux-core/item`.
- [KitchenItem](../../packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/)
  is the reference for [server operations](../../packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/server/)
  and [validation shared by Create and Update](../../packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/server/input.ts).
  Its [shared model](../../packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/shared/item.model.ts)
  describes the native record.
- [Shift](../../packages/extensions/fireux-kitchens/entities/Kitchen/records/Shift/)
  is another Record under `entities/Kitchen/records/`.
- [Menu](../../packages/extensions/fireux-kitchens/entities/Menu/) stays at
  `entities/Menu/` with the `KitchenMenu` discovery prefix.
  See [classification](entities.md#kitchen-owned-menu-identity).

[Workspace](workspace.md) is a management environment, independent of
domain ownership. Its layer supplies the parent page, Overview and visual layout.
Workspace selects the Entity and enforces reference access. Record readers
and domain commands stay with their owners.

The Service/Offering boundary remains open. An App may organize
its own feature components under an entity while keeping reusable domain
contracts and authority in the owning package.

## Domain component surfaces

Use the discovery prefix plus a responsibility filename, such as
`KitchenItemForm` from `Kitchen/records/Item/components/Form.vue`.

| File | Responsibility |
| --- | --- |
| `Collection.vue` | Collection experience |
| `Detail.vue` | Individual Entity or Record experience |
| `Card.vue` | Compact representation of supplied data |
| `Pill.vue` | Compact identity link, such as a selected Workspace Entity |
| `Form.vue` | Reusable editable fields, draft and interaction |
| `Create.vue`, `Edit.vue` | Independent creation or editing workflows where justified |

Keep specialised components for distinct work, such as Menu publishing.
Each Workspace App selects its Entity type through `app.workspace` and supplies
its Footer with the Entity’s Pill and Core UserPill. FireUX and Misebox override
the shared Navigation for domain routes.
Extract for a coherent interaction and avoid forwarding-only components.
