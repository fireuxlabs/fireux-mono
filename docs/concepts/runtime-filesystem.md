# Runtime ownership

Updated: 2026-12-04
Role: implementation map for the [FireUX spine](fireux.md#active-spine)

Keep native Nuxt and Nitro entry points in their conventional locations.
Within each runtime, group FireUX behavior by domain owner. This revises the
technical-role-first convention recorded in [Alpha 30](../handoffs/alpha-30.md).
Core Item, Kitchen, KitchenItem and Menu were the first native references.
The convention now applies to the active App, Ecosystem, User, Project and
Product implementations. Historical `src/runtime` layers record behavior
and consumer dependencies. When a replacement is approved, update affected
consumers and retire the superseded implementation within scope. Keep phase
boundaries explicit.

## Native entrypoints and domain owners

| Runtime | Entity-first placement | Discovery |
| --- | --- | --- |
| Vue app | `app/<Entity>/components/`, `app/<Entity>/composables/` and `app/<Entity>/records/<Record>/` | Configure the owning Nuxt layer's `components` and `imports.dirs` for folders that need auto-import. Use direct imports for private implementation. |
| Nitro server | `server/<entity>/` and `server/<entity>/records/<record>/` | Keep HTTP handlers in `server/api/` or `server/routes/`. Import domain operations from the owning directory. |
| Shared contracts | `shared/<Entity>/` and `shared/<Entity>/records/<Record>/` | Use explicit imports. Export a package path when a consuming package or App needs the contract. |

Keep pages, layouts, middleware, shared application components and
infrastructure in their native roles. Trusted commands and authorization stay
server-side. Put runtime-neutral contracts in `shared/`. Storage types used
only by server operations can stay with those operations. App-owned routing
and composition stay with the App. Database nesting, navigation and source
ownership can differ.

Use `read.ts`, `create.ts`, `update.ts` and `delete.ts` for the operations an
entity actually exposes. Reuse owner-scoped guards and validation when multiple
operations need them. Keep storage projection and legacy interpretation out of
route handlers.

## Native references

- [Core App](../../packages/core/fireux-core/README.md#app-entity-reference)
  is the first native Entity reference. It keeps the persisted model and
  trusted operations in `server/app/`, HTTP entry points in `server/api/app/`,
  and the composable and presentations in `app/App/`.
  [Ecosystem](../../packages/core/fireux-core/app/Ecosystem/) and
  [User](../../packages/core/fireux-core/app/User/) also group Vue code by owner.
- [Project](../../packages/extensions/fireux-projects/layer/app/Project/) and
  [Product](../../packages/extensions/fireux-products/app/Product/) use the
  same owner-first placement in their native layers.

- [Core Item](../../packages/core/fireux-core/app/Item/components/) keeps
  Pill, Card and Detail together. The [shared Item contract](../../packages/core/fireux-core/shared/Item/item.ts)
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

AppUser's classification and the Service/Offering boundary remain open.
Keep their current placement until ownership is settled. An App may organize
its own feature components under an entity while keeping reusable domain
contracts and authority in the owning package.

## Domain component surfaces

Name reusable components by entity and responsibility, such as `ItemDetail`.
Include the record owner when the component performs owner-specific work, such
as `KitchenItemDetail` or `KitchenMenuCollection`. Use Workspace in a name
when it identifies a distinct experience. App routes and navigation can
compose these surfaces independently of the source hierarchy.

Maintained legacy layers can still use navigation-shaped folders and names
such as `<Entity>Workspace<Capability><Child>`. Keep those conventions with
their existing consumers until the family is reviewed.
