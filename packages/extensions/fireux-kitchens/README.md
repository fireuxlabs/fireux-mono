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

The following import and specialist Menu workflows describe intended behaviour.
Their [routes remain unavailable](#native-kitchen-layer).

The [import endpoint](server/api/kitchen/%5Bid%5D/menu-import.post.ts) checks
Kitchen access in the same transaction as the import. Repeating a source
reopens the saved Menu in that Kitchen.

[Upload existing Menu](entities/Menu/components/Import.vue) reads PDFs and
images in the browser with PDF.js and local English OCR. Operators can add
files across selections and remove individual photos before import. The
reader processes files in order, skipping byte-identical files. Clear results go
straight to import. The reader lists specific uncertainties for confirmation
before saving, including missing currency and unpriced Items. Conflicting
amounts and unreadable pages stop import. Kitchen owns currency setup.
The App supplies the saved Menu destination. Edit catalogue data in Item
and commercial offerings in Menu.
[Import](entities/Menu/server/import.ts) checks authority, currency and the
current catalogue inside one transaction. It uses full Item IDs, matching
category, name and description. A printed sharing qualifier can refer to the
same preparation with an identical non-empty description. Ambiguous matches
stop the write. Each offering gets its own ID. The operation creates one
unpublished Menu and missing Items. The ordered file digest on that Menu
identifies repeat submissions within the Kitchen. No source file is stored.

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

Workspace home and Misebox [Identity](../../../projects/misebox/misebox-app/app/pages/workspace/identity.vue)
share the [Kitchen Detail](entities/Kitchen/components/Workspace/Detail.vue) for the saved name and description.
With the Auth and Firestore emulators connected, both views offer first creation
when no Kitchen reference exists and allow editing the selected Kitchen.
The [Kitchen Cell and Pill study](../../../projects/misebox/misebox-app/app/pages/docs/components/kitchen/index.vue)
supplies an illustrative icon. Both components use initials when no public image is available.
The ordinary [Kitchen update](entities/Kitchen/server/update.ts) accepts only
name and description through the emulator-only PATCH route. [Currency](entities/Kitchen/components/Workspace/Currency.vue) and
[venue settings](entities/Kitchen/components/Workspace/MenuSettings.vue)
remain parked with the [settings reader](entities/Kitchen/server/parked.ts).
When restoring settings, require explicit confirmation for initial currency,
preserve a configured currency and require a registered operator to enable
discovery through `identity.visible`. The translation preference maps to
`menus.translation` in storage. Changing it must not trigger translation.
[Menu publication](entities/Menu/server/public.ts) has its own flag.

Misebox [Settings](../../../projects/misebox/misebox-app/app/pages/workspace/settings.vue)
shows their unavailable state for the selected Kitchen.
With the Storage emulator connected, the [private Workspace logo](../fireux-workspace/README.md#private-logos)
uses a server-managed `identity.logo` path. Historical artwork remains read-only.
Cover images and other branding controls remain deferred.

## Native Kitchen layer

The [native Kitchen layer](nuxt.config.ts) is consumed as `fireux-kitchens`
by [Misebox](../../../projects/misebox/misebox-app/README.md).
[Kitchen mutations](../../../docs/concepts/entities.md#private-entity-routes)
are available only with the Auth and Firestore emulators. Creation attaches
the Kitchen ID atomically. Edits and deletion recheck the verified AppUser’s
exact `{ type: 'kitchen', id }` reference in the transaction. Ordinary Item and
Menu operations require both emulators and that same Kitchen reference.
Hosted writes, hosted private child reads, Shift and Recipe return HTTP 503.

GET `/api/kitchen` and `/api/kitchen/[id]` require [configured read admission](../../core/fireux-core/README.md#collection-and-detail-reads).
The [reader](entities/Kitchen/server/read.ts) projects the document ID, name
and description independently of Workspace membership and Menu publication.

The [public Menu endpoint](server/api/public-menu/%5Bid%5D/%5BmenuId%5D.get.ts)
uses separate [public delivery and publication checks](../../../docs/concepts/family-menu.md#publication-and-customer-access).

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
remains unavailable for appearance, sections, offerings, pricing and publication.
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
still submits a name and description for section callers. Workspace Detail
sends only changed fields and leaves publication, contents and theme intact.

Use the native reference above for current Kitchen management. The
[Item and Service source review](../../../docs/audits/2026-11-29-misebox-item-and-service-review.md)
records earlier consumers and compatibility evidence. It does not authorize
a migration, deployment, or access change.
