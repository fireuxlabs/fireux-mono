<!-- docs/concepts/entities.md -->
# Entities

## Purpose

This map owns domain classification. See the [Canon](fireux.md#native-source-conventions)
for operations and the [runtime map](runtime-filesystem.md) for placement.

## Working vocabulary

| Term | Meaning |
| --- | --- |
| Entity | A first-class domain identity with a meaningful lifecycle |
| Workspace Entity | An Entity selected through Workspace to establish the operating context |
| Shape | Embedded, calculated, or transport data with no independent lifecycle |
| Primitive | A reusable low-level value type |
| Bucket | An organizational folder or grouping |
| Detail | Acquisition of one object |
| Collection | Acquisition of a set of objects |
| Data | The acquired result |
| Fetch | The native technical acquisition mechanism |

Classify the domain responsibility before introducing an Entity contract.
Ask what the concept owns, what is referenced, and where the lifecycle and
authority belong. A document ID, route, or child collection alone does not
answer those questions. A first-class Entity may be stored under another
Entity's path. A record describes stored data. It requires no separate
architectural classification or directory.

Distinguish storage nesting, access authority, implementation ownership and
operational identity. An Entity can depend on another for existence and
access while owning a meaningful lifecycle. Keep canonical facts with their
owners and treat read projections as Shapes.

## Workspace Entity family

The native siblings share [Workspace mechanics](fireux.md#organisation-and-identity).
Each Entity owns its properties, embedded capability configuration and domain
behaviour. Its operations remain independent of the management interface.

| Product | Workspace Entity |
| --- | --- |
| FireUX | [Project](../../packages/extensions/fireux-projects/README.md) |
| Misebox | [Kitchen](../../packages/extensions/fireux-kitchens/README.md) |
| BuenoHost | [Property](../../packages/extensions/fireux-properties/entities/Property/) |
| Granite | [Portfolio](../../packages/extensions/fireux-portfolios/entities/Portfolio/) |
| FairTrace | [Client](../../packages/extensions/fireux-clients/entities/Client/) |

The [Property layer](../../packages/extensions/fireux-properties/nuxt.config.ts)
and [Portfolio layer](../../packages/extensions/fireux-portfolios/nuxt.config.ts)
register independent domains. Historical relationships and document shape
do not determine [Workspace access](workspace.md#context-and-capabilities).

## Classification map

| Concept | Role and ownership |
| --- | --- |
| App | Core admission using the configured App ID and Ecosystem scope |
| Auth, AppUser | Core exposes Firebase identity and owns App-scoped membership |
| Item | Kitchen-scoped catalogue Entity with reusable identity, classification and availability |
| Menu | Kitchen-scoped Entity, with its own acquisition, commands, and publication |
| Place, Business | Independent venue/location and organization Entities |
| Supplier | Workspace Entity for supplier operations |
| MarketplaceStore | Commerce Entity that owns its offers and operational records |
| Product | Commercial Entity, with owned price records |
| Ingredient | Canonical culinary Entity |
| Recipe | Independent domain Entity. Final ownership remains under review |
| KitchenOrder | Kitchen-scoped Entity with its own accepted Order and fulfilment lifecycle |

Use the [Firestore coverage map](firestore-entity.md) and owning package
READMEs to verify storage and authority for a concrete feature.

## Entity operations

Under `entities/<Entity>/`, keep one model in `shared/`, the principal
`composables/useX.ts` and `server/create.ts`, `read.ts`, `update.ts` and
`delete.ts`. Place native [Nitro routes](fireux.md#nitro-routes) under the
layer’s `server/api/`. Preserve parent IDs for scoped Entities.
The five Workspace Entity models declare `X`, `XCreate`, `XUpdate` and
`XRead`. List editable fields explicitly. Creation accepts an optional
description and defaults it to an empty string. The ordinary `XRead` contains
the document ID, name and description. Use a distinct `XDetail` only for a
richer projection. [Kitchen](../../packages/extensions/fireux-kitchens/entities/Kitchen/shared/kitchen.model.ts)
groups each capability's settings and records in the model. Its private
Detail can include settings without loading child records.

The active read-only composables expose exactly `read()` and `read(id)`.
Collection calls `read()` once and renders one Cell per `XRead` in a
`UPageGrid`. It leaves the grid blank while loading, when no records match
or when data is unavailable. Detail calls `read(id)` for one record.
For the five Workspace Entities, Cell links to Detail with a ghost
`UPageCard` showing the name and description. Detail uses Pill as its
heading. Neither Cell nor Pill fetches records. These Entities use
[configured reads](../../packages/core/fireux-core/README.md#collection-and-detail-reads).
Product filters by the configured App and publication status. Both ordinary
Product reads use the same field list and validate the same projection.
Recipe is independent and its reader takes an explicit list of permitted IDs.
Item and Menu use the shared reader with the parent Kitchen’s collection
path and database. All six private GETs remain unavailable pending admission.

Core [App, User and AppUser](../../packages/core/fireux-core/README.md#collection-and-detail-reads)
expose ordinary collections only. App admission and account participation
are independent of these lists. User and AppUser labels are opaque.

Keep interaction state and specialist commands with their owning
capability, outside the composable and the CRUD routes.
Run `node --test tests/entity-contract.test.js` to verify the read surface,
reactive IDs and parent scope. The table includes the write contracts
to restore when private admission is available.

| Operation | Route file | Result |
| --- | --- | --- |
| `read()` | `index.get.ts` | Reactive Collection |
| `read(id)` | `[id].get.ts` | Reactive Detail |
| `create(input)` | `index.post.ts` | Saved Entity including its ID |
| `update(id, changes)` | `[id].patch.ts` | Saved Entity including its ID |
| `delete(id)` | `[id].delete.ts` | `void` |

Only an omitted argument selects Collection. If the caller supplies an
unresolved ID, wait without fetching. Fetch Detail when the ID resolves
or changes. Expose native Nuxt `data`, `status`, `error` and `refresh`.

When enabled, `create(input)` requires explicit Entity fields.
The caller can pass an abort signal separately. Item and Menu capture their
Kitchen at acquisition. Each Entity validates its own input on the server.

The Entity owns its model, validation, domain rules, server operations and
reconciliation of mounted reads. Return the server's saved result directly.
Core owns authenticated transport and account isolation. A shared Entity
supplies both client and server implementation. A route grants no permission. Each Entity must define who may delete it and
what happens to dependent data before deletion can be enabled. Never infer a
cascade from a collection path or a Workspace reference.

Each operation persists the Entity alone. Kitchen owns its document and
scopes Item and Menu operations. No base operation creates participation,
a reference or a selection. Product's public catalogue remains read-only.

## Private Entity routes

Private Entity handlers return HTTP 503 before accessing Firebase. This covers
all nine Entities' writes and the private Recipe, Item and Menu reads.
The five Collection and Detail pairs and the published Product catalogue
have separate read boundaries. The five ordinary Detail readers take the
configured database and a validated document ID. Each reader uses its
Entity’s collection and field list. Parked writes must fail at their own
operation boundary before accessing data.

Before enabling private access, verify the caller and active App, match
the route's type and ID to the caller's references, and repeat checks in
write transactions. Initial creation requires an active global App and no
existing reference of that type. Any additional Project creation requires
explicit intent and existing participation. Preserve other references and
attach the new ID atomically through [AppUser](../../packages/core/fireux-core/entities/AppUser/server/create.ts).
Item and Menu writes require access to the parent Kitchen.

The [CRUD emulator suite](../../tests/entities.test.js) is parked until private
admission and its isolated test fixture return. Restore rollback and concurrent
first-creation coverage before enabling writes. Emulator configuration alone
grants no access.

The active scope covers Project, Product, Kitchen, Item, Menu, Client,
Portfolio, Property and Recipe. The other 21 reviewed candidates remain deferred
or owned by their existing capabilities and do not constrain this contract.

## Entity and Workspace patterns

Use the [principal acquisition contract](fireux.md#client-acquisition) and
[Workspace composition convention](workspace.md#context-and-capabilities).
A relationship view can combine facts without becoming a persistence owner.

## Identity plus membership

Firebase Auth owns identity and anonymous status. AppUser owns App participation.
Core validates the typed references stored on that membership.
[Workspace](workspace.md#context-and-capabilities) selects among them.
Membership does not substitute for a domain-specific access
grant. Domain commands enforce resource authority independently of what the
Workspace shows.

An organization may involve a Business, one or more Places, and domain
operators. Place owns venue identity. Business owns organization identity.
Links to a Place or Business do not grant editing rights to the linked
entity. Verify the owning domain's relation and current command before
changing it.

## Kitchen-owned Menu identity

Kitchen owns the catalogue and supplies scope and private access for both Item
and Menu. They are sibling Entities. An Item can exist without a Menu.
The ordinary Menu reader uses `kitchens/{kitchenId}/menus/{menuId}`
independently of Workspace. Menu owns publication
and embeds MenuItems and sections. Each MenuItem
references a catalogue Item and carries its own selling terms. See the
[Menu offering contract](family-menu.md#native-menu-contract).

## Parent-owned records

| Data | Owner and responsibility |
| --- | --- |
| Shift entry | Kitchen operational entry with revision checks |
| KitchenStation and Preparation | Kitchen owns its operational records and associations |
| SupplierItem | Supplier owns its offer. Kitchen-specific terms belong to the private purchasing relationship |
| ProductPrice | Product owns its price record and the provider binding |
| KitchenSale | Kitchen owns the immutable result derived from a completed KitchenOrder |
| Customer profile and Order link | User owns preferences and customer links. Orders own operational lifecycle |

Kitchen owns the KitchenSale storage scope. The Order provides the
originating identity and completion fact. See the [finance map](finance.md) for the accounting and
projection boundary.

## Directory and presentation views

A public directory entry, card, or Detail projection is a Shape. It can
assemble safe fields for a particular audience while the original Entity
retains its identity. A locator can help find a record. Access still comes
from the canonical owner and its authorized reader.

Misebox offers optional Item presentation. KitchenItem and SupplierItem retain
their distinct persistence and commands. Money values and IDs are primitives.
A financial event that uses a money value can have its own owner and lifecycle.

## Recipe ownership and Kitchen use

[Recipe](../../packages/extensions/fireux-kitchens/entities/Recipe/) has an
independent ID at `recipes/{id}`. The layer provides `useRecipe()` and
`/api/recipe`. Ingredient and Preparation IDs are references only. Hosting the
code in the Kitchens package grants no Kitchen, App or user access.

The [December 5 decision record](../handoffs/2026-12-05-alpha-4-walking-mode.md#6-recipe--ownership-flagged-for-review)
reopened the prior User-only ownership decision. Chef attribution, Kitchen
provenance, usage associations, publication, and legal ownership require
distinct treatment. Editing, publication, and operational authority still
need agreement.

Prior approved-version adoption and retained Kitchen use are decision
evidence for that review. They do not resolve Recipe ownership or authorize
a migration. See the [roadmap](../roadmaps/fireux-priorities.md#decisions-to-confirm-before-scheduling)
for when this work can be scheduled.

## Guardrails

Keep private fields and access data with their honest owner. Preserve exact
resource authorization in commands and projections. Avoid derived identity
collections, duplicate public Entity types, and inverse links unless a
maintained workflow demonstrates their need. Keep migration plans with the
work that owns them.
