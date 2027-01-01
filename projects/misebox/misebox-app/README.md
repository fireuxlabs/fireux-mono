<!-- projects/misebox/misebox-app/README.md -->
# Misebox App

Misebox composes native FireUX Core App admission, Auth and AppUser
experiences. It adds `fireux-kitchens` for [Kitchen](../../../packages/extensions/fireux-kitchens/README.md).
[Home](app/pages/index.vue) and [Workspace](app/pages/workspace/index.vue) both render `KitchenWorkspace`.
[Core](../../../packages/core/fireux-core/README.md#auth-and-appuser) establishes
Firebase identity on startup. Workspace restores the selected Kitchen.
Guests can save their Kitchen from Account by linking Google to the same UID.
If Google already belongs to another account,
stay as guest or try another account. Confirming a switch can permanently lose
access to guest work. It does not transfer the Kitchen.
Opening the homepage never creates a Kitchen.
Entering Identity requests eligible [first Kitchen creation](../../../docs/concepts/workspace.md#workspace-creation)
and edits to the selected name and description.
`useKitchenWorkspace()` supplies the selected Kitchen and its basic operations.
[Workspace Kitchen](app/components/Workspace/Kitchen.vue) handles missing selection and
membership recovery on the Settings, Item and Menu pages. Server operations enforce Kitchen authority.
[Editor lifecycle isolation](../../../docs/roadmaps/fireux-priorities.md#release-and-verification-gates)
remains a release requirement. Personal account
content lives at `/account`. The scoped Item and Menu pages require private reads.
Item and Menu GETs require the [Workspace read target](../../../packages/core/fireux-core/README.md#collection-and-detail-reads)
and the signed-in account’s Kitchen reference. Keep the hosted target unset
until membership integrity is verified. Writes still require both Firebase emulators.

## Kitchen operations

[Identity](../../../packages/extensions/fireux-workspace/app/pages/workspace/identity.vue) uses the
[shared editor](../../../packages/extensions/fireux-workspace/app/components/Workspace/Identity/Detail.vue)
for first creation and the selected Kitchen’s name, description, contact details, cuisine and establishment type. Edit also
supports a [private logo](../../../packages/extensions/fireux-workspace/README.md#private-logos).
[Settings](../../../packages/extensions/fireux-workspace/app/pages/workspace/settings.vue)
shows the Kitchen currency. Confirm it once here or on first import. Venue controls remain unavailable.
The sidebar shows the selected Kitchen and the top bar links to the account.
[Shared navigation](../../../packages/extensions/fireux-workspace/README.md)
groups Menus and Items under **Menus**. Their independent URLs remain
`/workspace/menus` and `/workspace/items`. Each link stays active on its
own Detail pages. Kitchen owns the catalogue. Misebox owns the
[Workspace theme](app/assets/css/main.css) scoped to `.workspace-layout`.
[Overview](../../../packages/extensions/fireux-workspace/app/pages/workspace/overview.vue)
lists Workspace references.

With Workspace reads enabled, [Items](app/pages/workspace/items/index.vue)
opens the selected Kitchen’s catalogue. Select an Item to preview it beside
the list or in a mobile drawer. Select it again or choose **Open item** for
[Detail](app/pages/workspace/items/%5BitemId%5D.vue). **Appears on** lists each linked
Menu once, even when it has several placements of the same Item.
Creating an Item opens its Detail page. Writable sessions can change availability
from the preview. The tab restores the selected Kitchen on reload when session
storage is available. Editing availability leaves
Menu placements intact. Deletion requires confirmation and is limited to
unlinked Items in a Kitchen with one participant.

[Menus](app/pages/workspace/menus/index.vue) uses the same Kitchen selection.
Select a Menu to preview its description, publication status and counts from the collection.
Select it again or choose **Open menu** to load its contents.
In a writable session, choose **New menu**, enter a name and optional description, then **Save** to
open an empty unpublished draft. [Detail](app/pages/workspace/menus/%5BmenuId%5D.vue)
shows the linked Items and their prices. The server permits deletion only
for empty, unlinked drafts in a Kitchen with one participant.

### Collections

[`/apps`](app/pages/apps/index.vue) uses [Core’s App collection](../../../packages/core/fireux-core/entities/App/components/Collection.vue)
with the Misebox database. It and [`/kitchens`](app/pages/kitchens/index.vue) show names and
descriptions without signing in when [configured collection reads](../../../packages/core/fireux-core/README.md#collection-and-detail-reads)
are enabled. [Kitchen Detail](app/pages/kitchens/%5Bid%5D/index.vue) reads the same fields.
These views grant no management access.
[`/users`](app/pages/users/index.vue) overrides the tenant page to show
one opaque card per User document in the Misebox database.

### Deferred destinations

Team, Bookings, Prep & Production, Stock & Purchasing, Food Safety, Equipment,
Finance and Reports render headings only. Shift components remain available
in the Kitchen package. Before restoring a page,
verify its account and Kitchen isolation and its recovery path.

### Preserved Shift behaviour

Reports summarise an inclusive date range using the same [Kitchen records](../../../packages/extensions/fireux-kitchens/entities/Kitchen/records/Shift/)
as the dated, searchable books. Dates and times use the operator's local clock.

- Team assigns station cover without granting access. Bookings tracks arrivals and covers.
- Prep tracks batches. Purchasing tracks quantities through receipt.
- Food Safety preserves the original temperature reading. Void and re-enter
  incorrect readings. Resolution requires a corrective note.
- Equipment tracks faults and servicing. Finance totals due and paid expenses
  in Kitchen currency and does not transfer funds.

## Standalone Menu Studio

[Menu Studio](app/pages/menus/index.vue) at `/menus` uses the ordinary Menu Collection.
Workspace shares its [Kitchen-scoped reader and Cell](../../../docs/concepts/runtime-filesystem.md#reference-capability)
and supplies its own destinations.
The App supplies Studio content, discovery and [links](app/utils/menuLinks.ts).
Studio uses the selected Kitchen. It cannot create one through Menu entry
or upload.

[Studio links](app/pages/menus/[id].vue) include `?kitchen=` because Menu IDs
are scoped to a Kitchen. The selected authorised Kitchen opens read-only Detail.
Other visitors can only read the published customer projection. An unqualified
ID resolves only if it matches one card in the public showcase.

## Menu management and publication

With writes available, **New menu** opens a blank draft after saving.
**Import menu** takes PDFs or photos in order, up to eight pages and 12 MB
per file. The saved Kitchen currency applies to all menus. Select **Review menu**
to correct names, sections, descriptions, categories and prices against the
originals. **Confirm and import** saves an unpublished draft. Files stay on
the device. Repeating the same import reopens the existing Menu without
applying new corrections. Edit the saved Menu in Studio instead.

In Workspace, **Add item** selects an existing Kitchen Item or creates one
together with its placement. The [Items page](app/pages/workspace/items/index.vue)
edits the catalogue independently. Availability affects every placement
on the next read. Removing an offering keeps the catalogue Item.

**New section** groups offerings. Select an offering to inspect it beside
the list or in a phone drawer. In a writable draft, edit its Menu name,
sections, price, options and extras, then choose **Save changes** or **Cancel**.
A saved Kitchen currency is required
for pricing. Removing the last section reference returns an offering to
Unassigned with its price intact.

**Preview** renders the saved Menu and linked Items privately in Workspace.
Unsaved edits stay in the editor. The preview uses the same customer layout
without visiting the public endpoint or changing publication status.

Appearance and publication controls remain deferred. The public page uses
the [customer renderer](../../../packages/extensions/fireux-kitchens/entities/Menu/components/Customer.vue)
for explicitly published Menus. See the
[Menu contract](../../../docs/concepts/family-menu.md#publication-and-customer-access).

## Development studies

The [Workspace miniature](app/pages/docs/components/presentation.vue) uses
the same authenticated Item and Menu reads for its fixed Kitchen. It exposes
no editing controls or private Storage paths.

The [Misebox Item study](app/pages/docs/components/misebox-item.vue) uses the
[native ecosystem Detail and presentation contract](../../../packages/ecosystem/fireux-misebox/README.md#misebox-item).
It compares two Margheritas from Kitchen and Supplier and a name-only
example. The optional culinary information includes classification, culinary
source, ingredients, explicit allergen statuses, and nutrition with a serving
or quantity basis. Production and procurement stay in their respective
example content. The App supplies all fixtures.

The [KitchenItem study](app/pages/docs/components/kitchen/item.vue) shows the
current model and the shared Tortilla de Patata example. The
[MenuItem study](app/pages/docs/components/menu/item.vue) references that
Item by ID. Its Lunch and Evening MenuItems supply CHF 12 and CHF 16
respectively in both the listing and the selected Detail.

## Local Firebase connection

[`nuxt.config.ts`](nuxt.config.ts) enables guest Auth and supplies the Web
registration. The Misebox layer selects `misebox-78f9c / misebox`. Core installs Auth
and VueFire once. Run `pnpm --filter misebox-app dev` and open
[port 3001](http://127.0.0.1:3001). Nitro uses Application Default Credentials.

Local development normally targets the configured database. Defer mutation tests
while emulators are prohibited. The Kitchen API checks the exact
Workspace reference. It does not independently verify an owner field.
