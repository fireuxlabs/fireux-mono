# Entities

Updated: 2026-12-06
Ref: f1f569535
Role: map, not canon

## Purpose

Explain FireUX's Entity, Record, Shape, and Primitive boundaries. The
[FireUX canon](fireux.md) and [operating rules](../../AGENTS.md) guide new
work. The owner's model, commands, readers, and routes establish the current
implementation. Use the [runtime map](runtime-filesystem.md) for placement
and the [Firestore entity map](firestore-entity.md) for storage and authority.

## Working vocabulary

| Term | Meaning |
| --- | --- |
| Entity | A first-class domain identity with a meaningful lifecycle |
| Workspace Entity | An Entity with an operator management experience |
| Record | Stored support truth owned by another Entity |
| Shape | Embedded, calculated, or transport data with no independent lifecycle |
| Primitive | A reusable low-level value type |
| Bucket | An organizational folder or grouping |
| Detail | Single-Entity acquisition |
| Collection | Multiple-Entity acquisition |
| Data | The acquired Entity or Collection |
| Fetch | The native technical acquisition mechanism |

Classify the domain responsibility before introducing an Entity contract.
Ask what the concept owns, what is referenced, and where the lifecycle and
authority belong. A document ID, route, or child collection alone does not
answer those questions. A first-class Entity may be stored under another
Entity's path. A Record can have a stable ID without an independent lifecycle.

Entity source is colocated under `entities/<Entity>/` beside the native runtime
entry points. Owner-specific Record code stays within its Entity. Keep canonical facts
with their owners and treat read projections as Shapes. Storage scope,
package placement, route composition, and access authority answer different
questions.

## Classification map

| Concept | Role and ownership |
| --- | --- |
| App, Ecosystem | Core Entities for Application identity and ecosystem organization |
| User, AppUser | Core Entities for canonical personal identity and App-scoped membership |
| Project | Workspace Entity owned by Projects |
| Kitchen | Workspace Entity owned by Kitchens |
| Menu | Kitchen-scoped Entity, with its own acquisition, commands, and publication |
| Place, Business | Independent venue/location and organization Entities |
| Supplier, Portfolio, Property | Domain-owned Workspace Entities |
| MarketplaceStore | Commerce Entity that owns its offers and operational records |
| Product | Commercial Entity, with owned price Records |
| Ingredient | Canonical culinary Entity |
| Recipe | Independent domain Entity. Final ownership remains under review |
| KitchenOrder | Kitchen-scoped Entity with its own accepted Order and fulfilment lifecycle |

Use the [Firestore coverage map](firestore-entity.md) and owning package
READMEs to verify storage and authority for a concrete feature.

## Entity and Workspace patterns

Use one public `use<Entity>()` entry point. Compose supported operations
inside it. For Detail, keep `use<Entity>Detail()` private to the same file
and expose `detail: { data, status, error }`. Use `collection` where the
Entity has a multiple-Entity operation. Use `GET /api/<entity>/detail`
for trusted-context Detail and `GET /api/<entity>/collection` for Collection.
Use an ID segment for caller-selected Detail. The [Core identity implementation](../../packages/core/fireux-core/README.md#auth-user-and-appuser)
is the Detail reference. A Workspace
composable can consume those operations and organize capabilities for the
operator. Workspace selection supplies scope. The consuming App owns
routing, navigation, and layout composition.

- [Project and ProjectWorkspace](../../packages/extensions/fireux-projects/README.md)
  are the simple reference. Project manages linked Ecosystems as a Workspace
  capability.
- [Kitchen and KitchenWorkspace](../../packages/extensions/fireux-kitchens/README.md#native-kitchen-layer)
  are the richer reference. Kitchen owns its reusable Items. The Items
  capability is acquired on demand under an explicit Kitchen identity.
  Workspace consumes Menu through its own primary composable.

Keep a single authoritative acquired record per authorization scope. A
relationship view can combine independently owned facts without becoming
another persistence owner.

## Identity plus membership

Auth supplies the verified identity and session. User owns the canonical
personal profile. AppUser owns App-specific membership, role, and
subscription. Membership does not substitute for a domain-specific access
grant. Domain commands enforce resource authority independently of what the
Workspace shows.

An organization may involve a Business, one or more Places, and domain
operators. Place owns venue identity. Business owns organization identity.
Links to a Place or Business do not grant editing rights to the linked
entity. Verify the owning domain's relation and current command before
changing it.

## Kitchen-owned Menu identity

Menu is one Kitchen-scoped Entity at `kitchens/{kitchenId}/menus/{menuId}`.
Publishing changes its visibility on that record. The guest route projects
it within the scope of the current release. The [Menu map](family-menu.md)
explains MenuItem pricing and the separation between offer, service, and
order.

## Parent-owned records

| Record | Owner and responsibility |
| --- | --- |
| KitchenItem | Kitchen owns reusable identity and operational context. Menu references it |
| MenuItem | Menu owns the placement, its order, and its selling price |
| KitchenStation and Preparation | Kitchen owns its operational records and associations |
| SupplierItem | Supplier owns its offer. Kitchen-specific terms belong to the private purchasing relationship |
| ProductPrice | Product owns its price record and the provider binding |
| KitchenSale | Kitchen owns the immutable result derived from a completed KitchenOrder |
| Customer profile and Order link | User owns preferences and customer links. Orders own operational lifecycle |

The retained [KitchenSale storage definition](../../packages/extensions/fireux-kitchens/src/runtime/kitchen/utils/sale.ts)
puts Sales under Kitchen. The Order provides the originating identity and
completion fact. See the [finance map](finance.md) for the accounting and
projection boundary.

MenuSection and MenuEntry are parent-owned records in the section-based
runtime. The native Menu uses flat MenuItems. Keep persisted paths and
compatibility requirements with the owning consumer.

## Directory and presentation views

A public directory entry, card, or Detail projection is a Shape. It can
assemble safe fields for a particular audience while the original Entity
retains its identity. A locator can help find a record. Access still comes
from the canonical owner and its authorized reader.

The generic Core Item and shared Misebox Item presentation are reusable
contracts. KitchenItem and SupplierItem retain their distinct persistence and
commands. Money values and IDs are primitives; a financial event that uses a
money value can have its own owner and lifecycle.

## Recipe ownership and Kitchen use

Recipe can exist independently of a Kitchen. Current Recipe readers and
commands remain Kitchen-scoped. The [December 5 decision record](../handoffs/2026-12-05-alpha-4-walking-mode.md#6-recipe--ownership-flagged-for-review)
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
