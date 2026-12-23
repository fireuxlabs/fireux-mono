<!-- packages/extensions/fireux-kitchens/README.md -->
# FireUX Kitchens

Updated: 2026-12-16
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

The [Kitchen MVP contract](entities/Kitchen/shared/kitchen.model.ts) requires a
name and description. Missing identity configuration reads as private (`visible: false`).
Currency can be absent until pricing Menu Items or recording expenses.
Kitchens owns price validation for Menu and Shift. Menu prices accept
nonnegative amounts with up to two decimal places.
Firestore supplies the ID through the document path. Workspace
creation writes only `My Kitchen` and an empty description alongside the typed
AppUser reference in one transaction. Publication slugs, Place links, assignments and
audit metadata sit outside the active Kitchen contract. Existing stored
fields are preserved.

Private Kitchen reads expose [Menu configuration](entities/Menu/server/read.ts)
as `kitchen.menus`. The demonstration value is `hello: 'world'` and
`translation` defaults to false unless the stored value is exactly true.
`kitchen.items` has no settings yet. Creation and edits leave both maps
untouched. The separate `menus` and `items` returned by
[useKitchenWorkspace](entities/Kitchen/composables/useKitchenWorkspace.ts)
operate on records in the Kitchen's subcollections.

First creation establishes missing App participation and starts with no Menus.
[Menu creation](entities/Menu/server/create.ts) accepts a name and optional description.
Each request creates a separate, empty, unpublished Linen Menu with a generated ID.
Individual drafts, including imports, carry `createdIndividually: true`.
A bodyless request adds the
three editable defaults atomically while the Collection is empty or contains
only individually created Menus. Renames and duplicate names have no effect on
that check. Existing unmarked Menus still prevent a second batch.

[Upload existing Menu](entities/Menu/components/Import.vue) reads PDFs and
images in the browser with PDF.js and local English OCR. Operators can add
files across selections and remove individual photos before import. The
reader processes files in order, skipping byte-identical files. It sends one set of
extracted fields after reading all files. Operators edit the draft in Studio.
[Import](entities/Menu/server/import.ts) rechecks the Kitchen, currency, Item
links and any empty Food or Drinks drafts in one transaction. It creates an
unpublished Menu and missing Items. The ordered file digest on that Menu identifies
repeat submissions within the Kitchen. No source file is stored.

The separate [Menu vision benchmark](../../../tests/menu-vision.mjs) is a
development check. It does not run on an operator upload. With approved page
images in print order, `NODE_ENV=development node tests/menu-vision.mjs --codex page*.png`
sends the pages through the [Codex transport](../fireux-ai/README.md) and
prints a proposed Menu. Keep the result outside the repository. Run
`node tests/menu-vision.mjs --check result.json reference.json 6` offline,
using the actual page count and an independent transcription. This compares
ordered offerings, Item reuse, categories, options and prices. Review wording
against the original pages. The benchmark has no Kitchen write authority.

[Menu](entities/Menu/shared/menu.model.ts) is a Kitchen-scoped Entity.
Each MenuItem references one Kitchen Item. Availability is a boolean on
that Item, defaulting to true for new and historical Items. An availability
PATCH updates only the Item. Studio and customer views resolve the saved
value through the same Item reference. Sections order MenuItems by ID.
A MenuItem owns its single price or named option totals and optional extras.
Removing a section keeps its MenuItems. Removing a MenuItem keeps the Item.
Creation and updates recheck the Kitchen reference in their transactions. The
[customer projection](entities/Menu/server/public.ts) reads only explicitly
published Menus and resolves Items within that Kitchen.

The native layer follows the [entity-first placement convention](../../../docs/concepts/runtime-filesystem.md).
Kitchen-specific [page styles](app/assets/styles/workspace.css) live in this layer.
Kitchen and Menu have separate source roots within each runtime that owns code.

Future branches use `orders`, `ingredients`, `recipes`, `prep`,
`stations`, `team` and `integrations` when their capabilities are implemented.
The native preparation branch is `prep`. Stored historical branches retain
their existing data.

## Kitchen identity

Workspace home edits the saved Kitchen name and description.
[Kitchen Card](entities/Kitchen/components/Card.vue) remains available.
[Currency](entities/Kitchen/components/Currency.vue) remains available in Menu Detail.
Currency requires explicit confirmation. The [Kitchen update](entities/Kitchen/server/update.ts)
prevents changing a configured currency. Visibility editing is deferred
until a product decision defines what `visible` controls and for whom.
[Menu publication](entities/Menu/server/public.ts) has its own flag.

Keep Settings at `/workspace/settings` until a concrete configuration need justifies controls.
Logo editing, cover images and other branding controls remain deferred.

## Native Kitchen layer

The [native Kitchen layer](nuxt.config.ts) is consumed as `fireux-kitchens`
by [Misebox](../../../projects/misebox/misebox-app/README.md).
The [Kitchen domain](entities/Kitchen/server/read.ts) supplies `kitchen` and
`kitchens` to [Workspace](../fireux-workspace/README.md). The verified caller’s
AppUser at `apps/{appId}/users/{uid}` must contain the exact `{ type: 'kitchen', id }`
in `myWorkspaces` for private reads and updates. The server owns the
array and rechecks the reference in write transactions.

The [public Menu endpoint](server/api/public-menu/%5Bid%5D/%5BmenuId%5D.get.ts)
uses separate [public delivery and publication checks](../../../docs/concepts/family-menu.md#publication-and-customer-access).

See [Kitchen reads](entities/Kitchen/server/read.ts) and the
[acquisition convention](../../../docs/concepts/fireux.md#server-acquisition).
Keep [edits](entities/Kitchen/composables/useKitchen.ts) scoped to the same
account and Kitchen. A denied edit clears that Detail.

[`useKitchenWorkspace()`](entities/Kitchen/composables/useKitchenWorkspace.ts)
uses the selected ID with `useKitchen(id)`. Both expose `kitchen` when acquired,
alongside `status`, `error`, `refresh`, `create` and `update`. Item and Menu operations
remain scoped to the selected Kitchen. The [identity reader](entities/Kitchen/server/identity.ts)
still accepts historical root `logo_image`, `currency` and `visible` values.
The Kitchen response omits `menus.hello`, `menus.translation` and the empty
`items` placeholder. Existing stored fields remain intact.
Entry never creates a Kitchen. [Workspace home](../../../docs/concepts/workspace.md#workspace-creation)
offers explicit first creation through a bodyless POST `/api/kitchen` and edits
the selected Kitchen’s name and description through the existing Kitchen update.
[Workspace creation](../fireux-workspace/server/create.ts) checks the empty reference list
inside the transaction and uses a generated Kitchen ID. Existing IDs remain valid.

The Kitchen Item catalogue stores name, description and category under
`kitchens/{id}/items/{itemId}`. New Items require one [Item category](entities/Kitchen/records/Item/shared/item.model.ts)
in `category` (`food`, `drink` or `merchandise`). Existing Items can omit it.
Only an explicit valid selection changes classification. Firestore supplies
the Item ID. The Workspace
can list, acquire, create and update native Items. Creation and updates
recheck the Kitchen reference in their transactions. Updates patch the
submitted fields and preserve stored data outside the catalogue contract.

Catalogue creation saves only the Item. Creation in Menu Detail also saves
a MenuItem in the selected Menu in the same transaction.
[Menu Detail](entities/Menu/components/Detail.vue)
edits sections and embedded MenuItems. Covers, previews and guest pages resolve
one [Menu appearance](entities/Menu/shared/theme.ts) independently of Kitchen.
The authorised Menu update transaction validates appearance choices and
edits Menu names.
See [publication](../../../docs/concepts/family-menu.md#publication-and-customer-access).

## Kitchen shift records

Misebox retains the Shift components and endpoints. Its book and report routes
currently show headings without acquiring entries.

[Shift entries](entities/Kitchen/records/Shift/shared/shift.model.ts) live at
`kitchens/{id}/shift-entries/{entryId}`. Seven operational books share
dated entries with book-specific fields, states and validation. Writes check
Kitchen access and revision in the transaction. Reports derive
totals from the same entries. Team records confer no access. Finance records
expenses only. The books load the Kitchen's history on demand.

## Development order

Develop Kitchen → Items → Menus. Service and Order workflows are deferred.
The [Menu family map](../../../docs/concepts/family-menu.md#catalogue-and-order-dependency-direction)
records their future responsibilities. The published Menu remains
independent of Services.

## Runtime retirement

The Kitchen Entity and Workspace composables live in
[`entities/Kitchen/`](entities/Kitchen/). The former Kitchen runtime, its routes, and the legacy module and layer
registrations are retired and available in Git history. The package still contains separate Menu, Ingredient, and User
runtime code from earlier implementations.

## Workspace Kitchen and Items

Use the native reference above for current Kitchen management. The
[Item and Service source review](../../../docs/audits/2026-11-29-misebox-item-and-service-review.md)
records earlier consumers and compatibility evidence. It does not authorize
a migration, deployment, or access change.
