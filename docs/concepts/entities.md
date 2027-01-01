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
| User | Core projects opaque labels from the configured database’s users |
| AppUser | Core owns App-scoped participation and projects opaque labels from the configured App’s users |
| Item | Kitchen-scoped catalogue Entity with reusable identity, classification and availability |
| Menu | Kitchen-scoped Entity, with its own acquisition, commands, and publication |
| [Business](../../packages/extensions/fireux-businesses/entities/Business/) | Organisation with optional Place links |
| [Customer](../../packages/extensions/fireux-businesses/entities/Customer/) | Private contact scoped to one Project or Business, separate from the User profile |
| [Enquiry](../../packages/extensions/fireux-businesses/entities/Enquiry/) | Work request linked to a Customer in the same Project or Business, with its own stage and follow-up |
| [Task](../../packages/extensions/fireux-tasks/entities/Task/) | Workspace-scoped action with an optional due date. Project alone supports a Customer or Enquiry link |
| [Supplier](../../packages/extensions/fireux-suppliers/entities/Supplier/) | Source catalogue and delivery terms |
| [Place](../../packages/extensions/fireux-places/entities/Place/) | Venue identity with description from `about` |
| [Shop](../../packages/extensions/fireux-marketplace/entities/Shop/) | Customer-facing shopfront at `marketplace-stores`, scoped to the managing App |
| [BlogPost](../../packages/extensions/fireux-blogs/entities/BlogPost/) | Public article or product post in `blogs`, addressed by slug |
| [Job](../../packages/extensions/fireux-jobs/entities/Job/) | Opening in `jobs` scoped by publication, App, category and employer relationships |
| Product | Commercial Entity, with owned price records |
| [Ingredient](../../packages/extensions/fireux-kitchens/entities/Ingredient/) | Independent culinary library in `ingredients` |
| Recipe | Independent domain Entity. Final ownership remains under review |

Use the [Firestore coverage map](firestore-entity.md) and owning package
READMEs to verify storage and authority for a concrete feature.

## Entity operations

Under `entities/<Entity>/`, keep one model in `shared/`, the principal
`composables/useX.ts` and `server/read.ts`. Add `create.ts`, `update.ts`
and `delete.ts` only for supported operations. Place native [Nitro routes](fireux.md#nitro-routes) under the
layer’s `server/api/`. Preserve parent IDs for scoped Entities.
The five Workspace Entity models declare `X`, `XCreate`, `XUpdate` and
`XRead`. List editable fields explicitly. Creation accepts an optional
description and defaults it to an empty string. The ordinary `XRead` contains
the document ID, name and description. Use a distinct `XDetail` only for a
richer projection. [Kitchen](../../packages/extensions/fireux-kitchens/entities/Kitchen/shared/kitchen.model.ts)
keeps optional identity and Menu settings on the root. Its Menus and Items
are separate Entities read from Kitchen subcollections.

The ordinary read contract is `read()` and `read(id)`.
Collection calls `read()` once and renders one Cell per `XRead` in a
`UPageGrid`. It leaves the grid blank while loading, when no records match
or when data is unavailable. Detail calls `read(id)` for one record.
For the five Workspace Entities, Cell links to Detail with a `UPageCard`
showing the identity, description and a directional icon. Cell and Detail
share the same Pill. Informational cards use the soft variant without a link.
Neither Cell nor Pill fetches records. The five Entities use
[configured reads](../../packages/core/fireux-core/README.md#collection-and-detail-reads).
Product filters by the configured App and publication status. Both ordinary
Product reads use the same field list and validate the same projection.
Recipe is independent and its reader takes an explicit list of permitted IDs.
Recipe GETs remain unavailable. Item and Menu read the parent Kitchen’s
subcollections in the same transaction that checks participation.

Business and Place project directory identities. Shop and BlogPost use
their own publication queries. The [Ingredient GETs](../../packages/extensions/fireux-kitchens/server/api/ingredient/)
use Core’s configured read boundary for the independent culinary library.
The [Job reader](../../packages/extensions/fireux-jobs/entities/Job/server/read.ts)
limits open, public Jobs by category, tenant and Ecosystem and checks the
linked Business, Place and source App. The [Supplier reader](../../packages/extensions/fireux-suppliers/entities/Supplier/server/read.ts)
requires a visible, active nested identity and resolves display fields through
the linked Business and its first Place. Bringli does not load the native layer.

Core [App, User and AppUser](../../packages/core/fireux-core/README.md#collection-and-detail-reads)
expose ordinary collections only. App admission and account participation
are independent of these lists. User and AppUser labels are opaque.

Keep interaction state and specialist commands with their owning
capability, outside the composable and the CRUD routes.
Run `node --test tests/entity-contract.test.js` to verify the read surface,
reactive IDs and parent scope. The five principal composables, Item and Menu
also expose `create`, `update` and `delete` for isolated use. Ingredient,
Product, Shop and BlogPost expose `create` and `update` alongside `read`.

| Operation | Route file | Result |
| --- | --- | --- |
| `read()` | `index.get.ts` | Reactive Collection |
| `read(id)` | `[id].get.ts` | Reactive Detail |
| `create(input)` | `index.post.ts` | Saved Entity including its ID, or HTTP 204 for a repeated initial creation |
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

For the [five Workspace Entities](#workspace-entity-family), [Create](../../packages/extensions/fireux-projects/entities/Project/server/create.ts)
accepts `XCreate`, allocates a document ID and stages the insert in the
caller’s transaction. A caller can attach that ID through Core AppUser
in the same transaction. Return `XRead` only once the transaction commits.

For these five Entities, [Update](../../packages/extensions/fireux-projects/entities/Project/server/update.ts)
accepts only `name` and `description`. Omitted fields stay unchanged and a
blank description clears the text. Update reads the existing document in
the caller’s transaction, applies the ordinary read projection and stages
only the validated fields. The [emulator test](../../tests/project-mutations.test.js)
exercises the POST, PATCH and DELETE handlers for all five Entities, including
concurrent creation, rollback and edit retries for Project.

Each [DELETE handler](../../packages/extensions/fireux-projects/server/api/project/%5Bid%5D.delete.ts)
requires one matching typed reference in the caller’s AppUser and one matching
AppUser across the database. [AppUser](../../packages/core/fireux-core/entities/AppUser/server/delete.ts)
checks both in the transaction. Each Entity checks existence and its own
dependencies. For example, [Project](../../packages/extensions/fireux-projects/entities/Project/server/delete.ts)
queries `ecosystems.project_id`. Missing access or a missing document returns
404. Duplicate references, sharing and dependencies return 409. The transaction
removes only the document and its reference. There is no cascade.

Existing child collections also block deletion. Firestore cannot enumerate
unknown subcollections transactionally, so this check cannot rule out a
concurrent child insertion. Keep deletion isolated to controlled fixtures.

## Private Entity routes

First creation verifies Firebase identity, global App eligibility and absence of an
existing reference of that type. Identity PATCH requires the exact typed AppUser
reference. Additional Project creation and parent DELETE still require the
[isolated Firebase target](../../packages/core/fireux-core/README.md#firestore-foundation)
before verifying identity. Run the registered handlers against that target
with `firebase emulators:exec --config firebase.test.json --only auth,firestore --project demo-fireux-entities 'node --test tests/project-mutations.test.js'`.
Item and Menu writes retain the emulator requirement. Their private GETs use
the [Workspace read target](../../packages/core/fireux-core/README.md#collection-and-detail-reads)
and verify the caller’s exact Kitchen reference in the read transaction.

The following POST and PATCH routes also require both emulators. Each
transaction checks the active App and the caller’s AppUser record.

| Entity | Required AppUser | Write scope |
| --- | --- | --- |
| [Ingredient](../../packages/extensions/fireux-kitchens/server/api/ingredient/) | Global App admin | Active library, unique names and aliases |
| [Product](../../packages/extensions/fireux-products/server/api/product/) | Admin or `canManageProducts` | Current App’s drafts |
| [Shop](../../packages/extensions/fireux-marketplace/server/api/shop/) | Admin or dev | App-managed drafts |
| [BlogPost](../../packages/extensions/fireux-blogs/server/api/blog-post/) | Admin | Current App’s private drafts |

Drafts stay outside published reads. Job starts open with App visibility.
Business also supports explicit first creation with atomic AppUser attachment
in the isolated FireUX Workspace. Business and Place edits preserve unrelated
fields. Supplier persistence
remains deferred.
The five Collection and Detail pairs and the published Product catalogue
have separate read boundaries. The five ordinary Detail readers take the
configured database and a validated document ID. Each reader uses its
Entity’s collection and field list. Parked writes must fail at their own
operation boundary before accessing data.

Verify the caller and active App, match
the route's type and ID to the caller's references, and repeat checks in
write transactions. Initial creation requires an active global App and no
existing reference of that type. Any additional Project creation requires
explicit intent and existing participation. Preserve other references and
attach the new ID atomically through [AppUser](../../packages/core/fireux-core/entities/AppUser/server/create.ts).
Item and Menu deletion requires sole Kitchen participation and checks for
dependencies. Deleting a child preserves the Kitchen and its AppUser reference.

The [Product](../../tests/product-draft-mutations.test.js) and
[BlogPost](../../tests/blog-post-drafts.test.js) suites exercise draft
authoring and exclusion from published reads. Run them with the same emulator
command as the principal suite, substituting the test paths.
The [older combined fixture](../../tests/entities.test.js) remains skipped.
It assumes uniform routes and superseded provider signatures. Emulator
configuration alone grants no access.

## Deferred ownership and retirement

The sixteen native domain read contracts are separate from Core identity.
A contract does not imply that an App has installed a layer or authorised a
query. The following fourteen have no new native API. Storage pointers
describe existing data, including where future ownership differs.

| Concept and source | Disposition |
| --- | --- |
| [KitchenOrder](../../packages/extensions/fireux-kitchens/src/runtime/server/api/ordering/submit.post.ts) | First-class Kitchen-scoped order and fulfilment lifecycle. The historical submission entry is incomplete |
| [Reservation](../../packages/extensions/fireux-reservations/src/runtime/property/models/reservation.model.ts) | First-class scoped Entity under `properties/{id}/reservations`. Kitchen reservations would have their own context |
| [Booking](../../packages/extensions/fireux-bookings/src/runtime/server/business/store.ts) | First-class scoped Entity under `businesses/{id}/bookings`. Kitchen booking remains a possible separate context |
| [ComplianceRecord](../../packages/extensions/fireux-compliance/src/runtime/portfolio/models/compliance-record.model.ts) | First-class scoped Entity under `portfolios/{id}/compliance-records` |
| [Document](../../packages/extensions/fireux-documents/src/runtime/portfolio/models/document.model.ts) | Independent identity. Preserve `portfolios/{id}/documents` |
| [GoQrDocument](../../projects/fireux/go-qr/server/utils/goQrDocs.ts) | Go QR candidate addressed by slug in `docs` |
| [JobApplication](../../packages/extensions/fireux-jobs/src/runtime/job/models/job-application.model.ts) | Jobs-specific candidate in `job-applications`. Review with the hiring lifecycle |
| [ShareProfile](../../packages/ecosystem/fireux-sharer/src/runtime/share-profile/models/share-profile.model.ts) | Profile scoped to an App. Preserve the Sharer implementation |
| [SupplierItem](../../packages/extensions/fireux-suppliers/entities/Supplier/records/Item/shared/supplier-item.model.ts) | Supplier-scoped catalogue item under `suppliers/{id}/items`, analogous to Kitchen Item |
| [Historical Portfolio Task](../../packages/extensions/fireux-tasks/src/runtime/portfolio/models/task.model.ts) | The native Task reader preserves the existing Portfolio path, legacy field names and in-progress status |
| [TranslationDocument](../../packages/extensions/fireux-sproochli/src/runtime/models/translation.model.ts) | Sproochli only, at `translation_documents` |
| JobEngagement | Retired from source along with acceptance and hiring capacity. Historical JobApplication status remains readable |
| MarketplaceOffer | Retired from source, including Store joins, authoring and dependent moderation actions |
| MarketplaceOrder | Retired from source, including buyer and seller actions in Interlaken Essen |

The last three retirements affect code alone. Preserve the existing documents in
`job-engagements`, `marketplace-stores/{id}/offers` and
`marketplace-stores/{id}/orders` and their access controls.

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
