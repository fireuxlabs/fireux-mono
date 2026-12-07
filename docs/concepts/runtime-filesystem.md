# Runtime ownership

Updated: 2026-12-07
Role: implementation map for the [FireUX spine](fireux.md#active-spine)

FireUX colocates domain implementation in `entities/<Entity>/`. Nuxt owns
application infrastructure under `app/`, generic shared infrastructure under
`shared/`, and Nitro entry points and infrastructure under `server/`. Auth
belongs to the native spine. Core implements this layout. Extensions, ecosystems
and consuming Apps retain their current layout until their own alignment.

## Native entrypoints and domain owners

| Responsibility | Entity placement | Registration |
| --- | --- | --- |
| Vue presentation and acquisition | `components/` and `composables/` | Register component names and composable discovery explicitly in the owning Nuxt config when needed. |
| Runtime-neutral domain contracts | `shared/` | Import explicitly and export a package path for external consumers. |
| Trusted operations and storage models | `server/` | Native handlers in `server/api/` or `server/routes/` import the operations. |
| Owned records | `records/<Record>/` | Apply the same placement within the Record where needed. |

Keep system-wide assets in `app/assets/`. An Entity can keep assets it owns
in `entities/<Entity>/assets/` when needed.

Create directories only for responsibilities the Entity has. Include colocated
files in the applicable Nuxt TypeScript projects. Keep pages, layouts,
middleware and routing with their native runtime and consuming App. Preserve
Vue, shared and Nitro import boundaries independently of filesystem placement.
Database nesting, navigation and source ownership can differ.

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
- [Project](../../packages/extensions/fireux-projects/layer/app/Project/) and
  [Product](../../packages/extensions/fireux-products/app/Product/) use the
  same owner-first placement in their native layers.

- [Core Item](../../packages/core/fireux-core/entities/Item/components/) keeps
  Pill, Card and Detail together. The [shared Item contract](../../packages/core/fireux-core/entities/Item/shared/item.ts)
  is available as `fireux-core/item`.
- [Kitchen](../../packages/extensions/fireux-kitchens/app/Kitchen/) owns its
  presentation, selection and acquisition. [KitchenItem](../../packages/extensions/fireux-kitchens/app/Kitchen/records/Item/)
  is an owned record. Its [shared model](../../packages/extensions/fireux-kitchens/shared/Kitchen/records/Item/item.model.ts)
  describes the native record and its [server operations](../../packages/extensions/fireux-kitchens/server/kitchen/records/item/)
  handle acquisition and basic writes. Historical Menu and ordering
  [choice rules](../../packages/extensions/fireux-kitchens/src/runtime/kitchen/utils/item-choices.ts)
  stay in the historical Kitchens runtime.
- [Menu](../../packages/extensions/fireux-kitchens/shared/Menu/menu.model.ts)
  has a distinct entity root despite Kitchen-scoped storage. Its study
  [placement shape](../../packages/extensions/fireux-kitchens/shared/Menu/records/Item/item.model.ts)
  lives under Menu and references a KitchenItem. The native
  [Kitchen-scoped Menu collection](../../packages/extensions/fireux-kitchens/app/Menu/components/Collection.vue)
  retains its existing component name. The [Menu reader](../../packages/extensions/fireux-kitchens/server/menu/read.ts)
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
