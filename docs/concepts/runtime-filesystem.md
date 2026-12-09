# Runtime ownership

Updated: 2026-12-08
Role: implementation map for the [FireUX spine](fireux.md#active-spine)

FireUX colocates domain implementation in `entities/<Entity>/`. Nuxt owns
application infrastructure under `app/`, generic shared infrastructure under
`shared/`, and Nitro entry points and infrastructure under `server/`. Auth
belongs to the native spine. Core and the Workspace Entities listed below
use this layout at the root of their owning package. Each package exports its
root `nuxt.config.ts` through `./layer` for Apps to extend.

## Native entrypoints and domain owners

| Responsibility | Entity placement | Registration |
| --- | --- | --- |
| Vue presentation and acquisition | `components/` and `composables/` | Use native `components` and `imports.dirs` in the owning layer's `nuxt.config.ts`. |
| Runtime-neutral domain contracts | `shared/` | Import explicitly and export a package path for external consumers. |
| Trusted operations and storage models | `server/` | Native handlers in `server/api/` or `server/routes/` import the operations. |
| Owned records | `records/<Record>/` | Apply the same placement within the Record where needed. |

Keep system-wide assets in `app/assets/`. An Entity can keep assets it owns
in `entities/<Entity>/assets/` when needed.

Create directories only for responsibilities the Entity has. Include colocated
files in the applicable Nuxt TypeScript projects. Resolve Entity paths relative
to the layer config. Register each component directory with its owner prefix
and discover composables from Entity composable directories. Keep pages, layouts,
middleware and routing with their native runtime and consuming App. Preserve
Vue, shared and Nitro import boundaries independently of filesystem placement.
Database nesting, navigation and source ownership can differ.

## Persisted Entity models

Define each stored Entity as a plain TypeScript type with the Entity's name in
`entities/<Entity>/server/`. The Firestore path owns the document ID. Readers
can expose that ID in their responses. Defaults, validation, acquisition,
projections and commands each belong with the code that uses them. A child
Record owns its model.

Only flat `name` and `description` fields are required on a Workspace Entity.
Relationships and domain-specific properties are optional. Use the shared
identity vocabulary where the Entity has that property: `short_name`, `slug`,
`logo_image`, `image_url`, `tagline` and `context`. Use `owner_id`,
`manager_id` and `operator_ids` for the respective roles, and explicit
`<entity>_id` and `<entity>_ids` fields for relationships. Use `active` and
`visible` where relevant and native Firestore timestamps in `created_at` and
`updated_at`. Preserve audit authorship and domain lifecycle distinctions
when migrating stored fields.

User and AppUser keep their own profile and membership fields.
[User](../../packages/core/fireux-core/entities/User/server/user.model.ts),
[AppUser](../../packages/core/fireux-core/entities/AppUser/server/app-user.model.ts),
[Kitchen](../../packages/extensions/fireux-kitchens/entities/Kitchen/server/kitchen.model.ts),
[Project](../../packages/extensions/fireux-projects/entities/Project/server/project.model.ts),
[Property](../../packages/extensions/fireux-properties/entities/Property/server/property.model.ts),
[Portfolio](../../packages/extensions/fireux-properties/entities/Portfolio/server/portfolio.model.ts),
[Supplier](../../packages/extensions/fireux-suppliers/entities/Supplier/server/supplier.model.ts)
and [Business](../../packages/extensions/fireux-businesses/entities/Business/server/business.model.ts)
define their persisted fields in their Entity's `server/` directory.

Use `read.ts`, `create.ts`, `update.ts` and `delete.ts` for the operations an
entity actually exposes. Reuse owner-scoped guards and validation when multiple
operations need them. Keep storage projection and legacy interpretation out of
route handlers.

## Native references

- [Core App](../../packages/core/fireux-core/README.md#app-entity-reference)
  is the first native Entity reference. It keeps the persisted model and
  trusted operations in `entities/App/server/`, HTTP entry points in `server/api/app/`,
  and the composable and presentations in `entities/App/`.
  [Ecosystem](../../packages/core/fireux-core/entities/Ecosystem/),
  [User](../../packages/core/fireux-core/entities/User/), and
  [AppUser](../../packages/core/fireux-core/entities/AppUser/) colocate their domain code the same way.
- [Project](../../packages/extensions/fireux-projects/entities/Project/)
  and [Kitchen](../../packages/extensions/fireux-kitchens/entities/Kitchen/)
  colocate presentation, acquisition, models and trusted operations under
  their Entity owners.
  [Product](../../packages/extensions/fireux-products/app/Product/) uses
  owner-first placement in its native layer.
- [Property](../../packages/extensions/fireux-properties/entities/Property/),
  [Portfolio](../../packages/extensions/fireux-properties/entities/Portfolio/),
  [Supplier](../../packages/extensions/fireux-suppliers/entities/Supplier/), and
  [Business](../../packages/extensions/fireux-businesses/entities/Business/)
  register Entity components and composables through their native layer configs.
  Pages and API entry points live in `app/pages/` and `server/api/`. Their Entity
  directories own presentation, acquisition, shared contracts, and server operations.

- [Core Item](../../packages/core/fireux-core/entities/Item/components/) keeps
  Pill, Card and Detail together. The [shared Item contract](../../packages/core/fireux-core/entities/Item/shared/item.ts)
  is available as `fireux-core/item`.
- [KitchenItem](../../packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/)
  is an owned record. Its [shared model](../../packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/shared/item.model.ts)
  describes the native record and its [server operations](../../packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/server/)
  handle acquisition and basic writes.
- [Menu](../../packages/extensions/fireux-kitchens/entities/Menu/shared/menu.model.ts)
  has a distinct entity root despite Kitchen-scoped storage. Its study
  [placement shape](../../packages/extensions/fireux-kitchens/entities/Menu/shared/records/Item/item.model.ts)
  lives under Menu and references a KitchenItem. The native
  [Kitchen-scoped Menu collection](../../packages/extensions/fireux-kitchens/entities/Menu/components/Collection.vue)
  retains its existing component name. The [Menu reader](../../packages/extensions/fireux-kitchens/entities/Menu/server/read.ts)
  projects saved format and status after the Kitchen API adapter verifies access.

An entity owns a record when it owns that record's authority or lifecycle.
A relationship stored as a reference can stay a reference. A folder under
`records/` does not imply a standalone document or a separate lifecycle for
an embedded shape. See [Entity classification](entities.md).

[Workspace](workspace.md) is a management environment, independent of
domain ownership. Its structural layout lives in the Workspace layer.
Entity selection, record readers and commands stay with their domain owners.

The Service/Offering boundary remains open. An App may organize
its own feature components under an entity while keeping reusable domain
contracts and authority in the owning package.

## Domain component surfaces

Name reusable components by entity and responsibility, such as `ItemDetail`.
Include the record owner when the component performs owner-specific work, such
as `KitchenItemForm` or `KitchenMenuCollection`. Use Workspace in a name
when it identifies a distinct experience. App routes and navigation can
compose these surfaces independently of the source hierarchy.

Maintained legacy layers can still use navigation-shaped folders and names
such as `<Entity>Workspace<Capability><Child>`. Keep those conventions with
their existing consumers until the family is reviewed.
