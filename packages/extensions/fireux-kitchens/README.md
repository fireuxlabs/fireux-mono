<!-- packages/extensions/fireux-kitchens/README.md -->
# FireUX Kitchens

The [native Ingredient](entities/Ingredient/) belongs to the [Nuxt layer](nuxt.config.ts).
The [Ingredient GETs](server/api/ingredient/) use Core’s
[configured read boundary](../../core/fireux-core/README.md#collection-and-detail-reads).
The [reader](entities/Ingredient/server/read.ts) projects active culinary records
from the independent `ingredients` collection and interprets legacy categories.
[Create](entities/Ingredient/server/create.ts) derives the document ID from the
name. [Update](entities/Ingredient/server/update.ts) keeps that ID and slug.
Both check active names and aliases in the same transaction as the schema v3
write. The library limit is 500 records. POST and PATCH require the
Firebase emulators and an administrator of the active global App.

Role: package landing map, not canon

`fireux-kitchens` owns reusable Kitchen domain contracts, Workspace surfaces,
Tools and trusted server behaviour. Apps install and compose the package.
Follow the [repo working rules](../../../AGENTS.md). Start with the source owner
for the relevant Kitchen capability.

See the [Menu and service glossary](docs/menu-service-glossary.md) for Kitchen
terminology and the current customer/staff boundary.

[Ignition Menu Demo](../../../projects/fireux/ignition-menu-demo/nuxt.config.ts)
uses [the customer layer](customer/nuxt.config.ts) for the two public Menu
reads and customer presentation. It has no operator or ordering routes.
Use an isolated project with an active App record, the FireUX ecosystem
binding and fictional published Menus. The demo has no default server target
and does not read another App's environment file.

## Native Kitchen and its records

Follow the [Kitchen instructions](AGENTS.md) for access and the
[Menu reference](../../../docs/concepts/runtime-filesystem.md#reference-capability)
for the path from App composition to trusted operations.

The [Kitchen MVP contract](entities/Kitchen/shared/kitchen.model.ts) requires a
name and description. Missing identity configuration reads as private (`visible: false`).
Currency can be absent until pricing Menu Items or recording expenses.
Kitchens owns price validation for Menu and Shift. Menu prices accept
nonnegative amounts with up to two decimal places.
Firestore supplies the ID through the document path. [Creation](entities/Kitchen/server/create.ts)
writes a name and description without creating membership or references.
Publication slugs, Place links, assignments and
audit metadata sit outside the active Kitchen contract. Existing stored
fields are preserved.

The [Kitchen model](entities/Kitchen/shared/kitchen.model.ts) holds optional
identity and Menu settings. Menus and Items live in their own Kitchen subcollections.
The [ordinary reader](entities/Kitchen/server/read.ts)
returns only the Kitchen ID, name and description. [Private settings](entities/Kitchen/server/parked.ts)
remain unavailable. [Kitchen deletion](entities/Kitchen/server/delete.ts)
requires a sole participant and rejects child records and Driver links
in the configured emulator database. Separate identity databases are
outside this check. Deletion never cascades.

A new Kitchen starts with no Menus. Each Menu requires a name and can have
a description. It starts empty and unpublished with its own ID and Linen theme.

Draft import and composition use the same [write boundary](#native-kitchen-layer)
as other Kitchen mutations. Appearance and publication remain deferred.

The [import endpoint](server/api/kitchen/%5Bid%5D/menu-import.post.ts) checks
Kitchen access in the same transaction as the import. Repeating a source
reopens the saved Menu in that Kitchen.

[Upload existing Menu](entities/Menu/components/Import.vue) reads PDFs and
images in the browser with PDF.js and local English OCR. Operators can add
files across selections and remove individual photos before import. The
reader processes files in order, skipping byte-identical files. Review the
parsed draft before saving. Operators can correct Menu and section names,
descriptions, Item categories, prices, options and extras. Missing currency
and unpriced Items are flagged. Conflicting amounts and unreadable pages
stop import. Kitchen owns currency setup.
The App supplies the saved Menu destination. Edit catalogue data in Item
and commercial offerings in Menu.
[Import](entities/Menu/server/import.ts) checks authority, currency and the
current catalogue inside one transaction. It uses full Item IDs, matching
category, name and description. An uncategorised historical Item can match
by name and identical nonempty description. A printed sharing qualifier can refer to the
same preparation with an identical non-empty description. Ambiguous matches
stop the write. Each offering gets its own ID. The operation creates one
unpublished Menu and missing Items. The ordered file digest on that Menu
identifies repeat submissions within the Kitchen. Import does not upload files.
A Menu can retain existing private Storage paths in `sourceFiles` in page order.
Only the count reaches private Detail. Public reads omit these references.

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
Each MenuItem references one Kitchen Item. The authenticated Item Detail
GET resolves [Menu references](entities/Menu/server/read.ts) in the same
read-only transaction. It returns one ID and name per linked Menu in
`appearsOn`. The Item collection makes no Menu query. Availability is a boolean on
that Item, defaulting to true for new and historical Items. An availability
PATCH updates only the Item. Menu Detail and customer views resolve the saved
value through the same Item reference. Sections order MenuItems by ID.
A MenuItem owns its single price or named option totals and optional extras.
For a partial pricing edit, the form supplies the values seen when it opened.
The transaction compares price and alternatives together and extras separately.
A conflicting edit returns 409. Reload before reapplying the change.
Removing a section keeps its MenuItems. Removing a MenuItem keeps the Item.
Ordinary Item and Menu creates and updates check for an
[existing parent](entities/Kitchen/server/parent.ts) at `kitchens/{id}` in the
same transaction as the child write. Updates retain the validated child
version and do not retry against a newer version. This check grants no access. The
[customer projection](entities/Menu/server/public.ts) reads only explicitly
published Menus and resolves Items within that Kitchen.

### Private Item photos

In the isolated Workspace, save the Item first, then open **Edit** to
[choose and crop a photo](entities/Item/components/Photo.vue). Only the
1080 × 1350 crop leaves the browser. The [Item handler](entities/Item/server/photo.ts)
stores a private WebP in the configured Storage emulator. The Item’s `image`
holds its revision and a 192 × 240 preview so a catalogue needs no per-row
downloads. Item Detail reads the portrait and falls back to the preview.
Historical HTTPS images still display. Replacing or removing a historical
link leaves its external file alone. Remove a managed photo before deleting
the Item. The public Menu projection excludes photos.

The native layer follows the [entity-first placement convention](../../../docs/concepts/runtime-filesystem.md).
Kitchen-specific [page styles](app/assets/styles/workspace.css) live in this layer.
Kitchen, Item and Menu are sibling Entities. Kitchen owns the catalogue and
supplies the scope for both Item and Menu operations.

[Recipe](entities/Recipe/shared/recipe.model.ts) is independent of Kitchen.
[useRecipe()](entities/Recipe/composables/useRecipe.ts) calls the
[Recipe routes](server/api/recipe/) for `recipes/{id}`. The server validates
instructions, inputs, expected yield and source. On [update](entities/Recipe/server/update.ts),
an explicit null clears `output_preparation_id`, `yield` or `source`.
Omitted fields remain intact. References do not activate Ingredient or
Preparation workflows. The native routes deny access even with a Recipe reference.
Recipe, Item and Menu updates use the checked document's update time as a
write precondition. A concurrent edit requires a fresh read before retrying.

Future branches use `orders`, `prep`,
`stations`, `team` and `integrations` when their capabilities are implemented.
The native preparation branch is `prep`. Stored historical branches retain
their existing data.

## Kitchen identity

Misebox uses the shared [Identity page](../fireux-workspace/app/pages/workspace/identity.vue)
for the saved name and description. It initiates eligible first creation
when no Kitchen reference exists and allows editing the selected Kitchen.
The [Kitchen Cell and Pill study](../../../projects/misebox/misebox-app/app/pages/docs/components/kitchen/index.vue)
supplies an illustrative icon. Both components use initials when no public image is available.
The ordinary [Kitchen update](entities/Kitchen/server/update.ts) accepts only
name, description, contact fields, cuisine, establishment type and regional preferences through authenticated PATCH.
[Currency](../fireux-workspace/app/components/Workspace/Currency.vue) confirms the first operating currency
in Settings or Import. The [transaction](../fireux-workspace/server/currency.ts) sets only
`identity.currency`, respects a historical root currency and blocks ambiguous prices.
[Venue settings](entities/Kitchen/components/Workspace/MenuSettings.vue) and the
[Shift settings reader](entities/Kitchen/server/parked.ts) remain parked.
When restoring venue settings, require a registered operator to enable
discovery through `identity.visible`. The translation preference maps to
`menus.translation` in storage. Changing it must not trigger translation.
[Menu publication](entities/Menu/server/public.ts) has its own flag.

Misebox [Settings](../fireux-workspace/app/pages/workspace/settings.vue) shows the operating currency and regional preferences.
The [private Workspace logo](../fireux-workspace/README.md#private-logos)
uses a server-managed `identity.logo` path. Historical artwork remains read-only.
Cover images and other branding controls remain deferred.

## Native Kitchen layer

The [native Kitchen layer](nuxt.config.ts) is consumed as `fireux-kitchens`
by [Misebox](../../../projects/misebox/misebox-app/README.md).
[Kitchen mutations](../../../docs/concepts/entities.md#private-entity-routes)
require authentication. Deletion remains isolated. Creation attaches
the Kitchen ID atomically. Edits and deletion recheck the verified AppUser’s
exact `{ type: 'kitchen', id }` reference in the transaction. Ordinary Item and
Menu writes require both emulators and that same Kitchen reference.
Private Item and Menu GETs require the [Workspace read target](../../core/fireux-core/README.md#collection-and-detail-reads)
and exact membership. With no approved target they return HTTP 503.
Hosted writes, Shift and Recipe remain unavailable.

GET `/api/kitchen` and `/api/kitchen/[id]` require [configured read admission](../../core/fireux-core/README.md#collection-and-detail-reads).
The [reader](entities/Kitchen/server/read.ts) projects the document ID, name
and description independently of Workspace membership and Menu publication.

The [public Menu directory](server/api/public-menu/index.get.ts) and
[customer Menu](server/api/public-menu/%5Bid%5D/%5BmenuId%5D.get.ts) require
the same configured target and origin, plus [App admission and publication checks](../../../docs/concepts/family-menu.md#publication-and-customer-access).
Only discovery requires `identity.visible`.

[useKitchen().read()](entities/Kitchen/composables/useKitchen.ts) acquires
the collection and `read(id)` acquires the same fields for one Kitchen.
Item and Menu reads take the Kitchen ID and verify participation in the
same transaction. Recipe has no Kitchen parent and remains unavailable.
The [identity reader](entities/Kitchen/server/identity.ts)
still accepts historical root `logo_image`, `currency` and `visible` values.

The Kitchen Item catalogue stores name, description and category under
`kitchens/{id}/items/{itemId}`. New Items require one [Item category](entities/Item/shared/item.model.ts)
in `category` (`food`, `drink` or `merchandise`). Existing Items can omit it.
Only an explicit valid selection changes classification. Firestore supplies
the Item ID. Private reads omit Items whose historical `kitchen_id` contradicts
the parent path. The field is optional and grants no access.
[Item creation](entities/Item/server/create.ts) defaults availability to true.
[Updates](entities/Item/server/update.ts) preserve omitted fields and reject
conflicting parent IDs. [Deletion](entities/Item/server/delete.ts) requires
sole participation and rejects Menu references, unresolved historical
placements and child collections. Assigning a saved Item to a Menu is separate.

[Menu creation](entities/Menu/server/create.ts) writes an empty, unpublished
Menu under the Kitchen. [Updates](entities/Menu/server/update.ts) accept only
name and description. [Deletion](entities/Menu/server/delete.ts) requires
sole participation and an empty unpublished draft without dependencies.
Child deletion preserves the parent Kitchen reference. The
[action endpoint](server/api/kitchen/%5Bid%5D/menus/%5BmenuId%5D/actions.post.ts)
edits sections, offerings and pricing on drafts. Adding a new Item here
creates the catalogue document and its placement atomically. Removing a
placement keeps the Item. A draft with source files cannot be deleted.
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

The [Item Workspace components](entities/Item/components/Workspace/) use
[`useItem(kitchenId)`](entities/Item/composables/useItem.ts) for the catalogue
and individual Items. The App supplies the selected Kitchen and destinations.
The [Cell](entities/Item/components/Cell.vue) keeps its ordinary Kitchen link
unless the caller supplies a destination. [Form](entities/Item/components/Form.vue)
submits only changed fields on edit. Images are read-only.

The [Menu Workspace components](entities/Menu/components/Workspace/) use
[`useMenu(kitchenId)`](entities/Menu/composables/useMenu.ts) and the same
destination convention. The [Menu form](entities/Menu/components/Form.vue)
submits name and description changes separately from composition. The
[Detail reader](entities/Menu/server/read.ts) resolves distinct linked Items
in one transaction batch. The picker loads the full catalogue only when opened.

Use the native reference above for current Kitchen management. The
[Item and Service source review](../../../docs/audits/2026-11-29-misebox-item-and-service-review.md)
records earlier consumers and compatibility evidence. It does not authorize
a migration, deployment, or access change.
