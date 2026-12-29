<!-- docs/concepts/entities.md -->
# Entities

## Purpose

This map owns domain classification. See the [Canon](fireux.md#native-source-conventions)
for operations and the [runtime map](runtime-filesystem.md) for placement.

## Working vocabulary

| Term | Meaning |
| --- | --- |
| Entity | A first-class domain identity with a meaningful lifecycle |
| Workspace Entity | An Entity with an operator management experience |
| Record | Stored domain data managed as part of its owning Entity |
| Shape | Embedded, calculated, or transport data with no independent lifecycle |
| Primitive | A reusable low-level value type |
| Bucket | An organizational folder or grouping |
| Detail | Acquisition of one Entity or Record |
| Collection | Acquisition of a set of Entities or Records |
| Data | The acquired result |
| Fetch | The native technical acquisition mechanism |

Classify the domain responsibility before introducing an Entity contract.
Ask what the concept owns, what is referenced, and where the lifecycle and
authority belong. A document ID, route, or child collection alone does not
answer those questions. A first-class Entity may be stored under another
Entity's path. A Record can have a stable ID without an independent lifecycle.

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
| Menu | Kitchen-scoped Entity with name and description edits. Publication belongs to a separate capability |
| Place, Business | Independent venue/location and organization Entities |
| Supplier | Workspace Entity for supplier operations |
| MarketplaceStore | Commerce Entity that owns its offers and operational records |
| Product | Commercial Entity, with owned price Records |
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
The principal composable exposes exactly `create`, `read`, `update` and
`delete`. Keep interaction state and specialist commands with their owning
capability, outside the composable and the CRUD routes.
Run `node --test tests/entity-contract.test.js` to check the exact method set.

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

The Entity owns its model, validation, domain rules, server operations and
reconciliation of mounted reads. Return the server's saved result directly.
Core owns authenticated transport and account isolation. A shared Entity
supplies both client and server implementation. A route grants no permission.
Each Entity must define who may delete it and
what happens to dependent data before deletion can be enabled. Never infer a
cascade from a collection path or a Workspace reference.

Each operation persists the Entity alone. Kitchen owns its document and
scopes Item and Menu operations. No base operation creates participation,
a reference or a selection. Product's public catalogue remains read-only.

[Server admission](../../packages/core/fireux-core/server/utils/entity-access.ts)
verifies the caller for private operations. The
[Workspace host](../../packages/extensions/fireux-workspace/server/middleware/entity-access.ts)
permits reads and edits against existing references, rechecked in write
transactions. For an explicit first creation, the host checks the App's
creation setting and empty reference list, then attaches the ID in the
same transaction. Existing Project participants may also create named
Projects. The host grants no standalone Entity deletion. Item and Menu
creation requires edit access to the parent Kitchen. No catalogue host
grants Product authoring.

The [local CRUD test](../../tests/entities.test.js) supplies admission for
one authenticated operator in a fresh named database on the loopback emulators.
It exercises the same handlers and collections for two creations, collection
and detail reads, an update and a clean deletion per Entity. It verifies the
survivor and absence of AppUser writes. Configuring an emulator grants no access.

With fresh Auth and Firestore emulators for `demo-fireux-entities` running,
use the following command from the repository root.

```sh
NODE_ENV=test GCLOUD_PROJECT=demo-fireux-entities \
  FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:28191 FIRESTORE_EMULATOR_HOST=127.0.0.1:28192 \
  node --test tests/entities.test.js
```

The active scope covers Project, Product, Kitchen, Item, Menu, Client,
Portfolio, Property and Recipe. The other 21 reviewed candidates remain deferred
or owned by their existing capabilities and do not constrain this contract.

## Entity and Workspace patterns

Use the [principal acquisition contract](fireux.md#client-acquisition) and
[Workspace composition convention](workspace.md#context-and-capabilities).
A relationship view can combine facts without becoming a persistence owner.

## Identity plus membership

Firebase Auth owns identity and anonymous status. AppUser owns App participation.
[Workspace](workspace.md#context-and-capabilities) owns the references stored
on that membership. Membership does not substitute for a domain-specific access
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
Menu owns publication and embeds MenuItems and sections. Each MenuItem
references a catalogue Item and carries its own selling terms. See the
[Menu offering contract](family-menu.md#native-menu-contract).

## Parent-owned records

| Record | Owner and responsibility |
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
