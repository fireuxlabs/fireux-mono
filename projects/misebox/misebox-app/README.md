<!-- projects/misebox/misebox-app/README.md -->
# Misebox App

Misebox composes native FireUX Core App admission, Auth and AppUser
experiences. It adds `fireux-kitchens` for [Kitchen](../../../packages/extensions/fireux-kitchens/README.md).
The [Workspace page](app/pages/workspace/index.vue) serves both `/` and `/workspace`.
[Core](../../../packages/core/fireux-core/README.md#auth-and-appuser) establishes
Firebase identity on startup. Workspace restores the selected Kitchen.
Guests can save their Kitchen from Account by linking Google to the same UID.
Registration enables publication. If Google already belongs to another account,
stay as guest or try another account. Confirming a switch can permanently lose
access to guest work. It does not transfer the Kitchen.
Opening Workspace or a nested destination never creates a Kitchen.
Workspace home offers [Create Kitchen](../../../docs/concepts/workspace.md#workspace-creation)
when initial creation is permitted.
The selected Kitchen supplies reactive scope through `useKitchenWorkspace()`.
[Workspace Kitchen](app/components/Workspace/Kitchen.vue) handles missing selection and
membership recovery on the Identity, Settings, Item and Menu pages. Server operations enforce Kitchen authority.
[Editor lifecycle isolation](../../../docs/roadmaps/fireux-priorities.md#release-and-verification-gates)
remains a release requirement. Personal account
content lives at `/account`. The scoped Item and Menu pages require private reads.
Their handlers return HTTP 503 until admission is restored.

## Kitchen operations

Workspace home and [Identity](app/pages/workspace/identity.vue) share the
Kitchen name and description editor. [Settings](app/pages/workspace/settings.vue)
shows the selected Kitchen's currency and venue controls. A registered operator
can enable directory listing for published Menus. Translation is a saved preference.
The sidebar shows the Kitchen and account. [Shared navigation](../../../packages/extensions/fireux-workspace/README.md)
groups Menus and Items under **Menus**. Their independent URLs remain
`/workspace/menus` and `/workspace/items`. Each link stays active on its
own Detail pages. Kitchen owns the catalogue. Misebox owns the
[Workspace theme](app/assets/css/main.css) scoped to `.workspace-layout`.
[Overview](../../../packages/extensions/fireux-workspace/app/pages/workspace/overview.vue)
lists Workspace references. [Workspace settings](app/pages/workspace/settings.vue) hosts the one-time Kitchen currency form.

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

[Menu Studio](app/pages/menus/index.vue) at `/menus` and Workspace share the
[full Menu editor](../../../docs/concepts/runtime-filesystem.md#reference-capability).
The App supplies Studio content, discovery and [links](app/utils/menuLinks.ts).
Opening the page never creates records.
For an eligible new operator, saving a named Menu or confirming the upload
currency creates the first Kitchen and refreshes membership. Registration
is required to publish or opt into public discovery.

[Studio links](app/pages/menus/[id].vue) include `?kitchen=` because Menu IDs
are scoped to a Kitchen. The selected authorised Kitchen opens the editor.
Other visitors can only read the published customer projection. An unqualified
ID resolves only if it matches one card in the public showcase.

## Menu management and publication

New Kitchens start without Menus. Choose **Create Menu**, enter a name and
optionally a description, then **Save** to open an empty unpublished Menu.

Choose **Upload Menu** to select PDFs and photos. Add files in order, up to
eight pages total and 12 MB per file. **Take photo** adds a page on touch
devices. Remove unwanted files before importing. Files stay on the device.
Confirm flagged details against the original or go back to the files.
**Menu ready** links to the saved Menu through **View Menu**.
New imports are unpublished. Importing the same files in the same order reopens that Menu.
Other Menus remain untouched.

The [Menus page](app/pages/workspace/menus/index.vue) shows published Menus
first, followed by populated drafts and empty Menus. Each cover opens
[Menu Detail](../../../packages/extensions/fireux-kitchens/entities/Menu/components/Detail.vue)
using the full document ID. Detail acquires the Menu and catalogue independently.

Choose **Add Item** to select a catalogue Item or create one. Creating an
Item here saves it in the Kitchen catalogue, then adds an offering
(`MenuItem`). If assignment fails, select the saved Item to retry.
Creating one on the
[Items page](app/pages/workspace/items/index.vue) leaves it unassigned.
Any Menu can include any category. Edit availability in the Item form.
Marking an Item **Sold out** affects all its offerings on the next read.
Reclassification preserves membership. [Item Detail](../../../packages/extensions/fireux-kitchens/entities/Item/components/Detail.vue)
links to the matching offerings.

Choose **New section** to organise the Menu. In either entrance, select an
offering to edit its display name, sections, price, alternatives and extras.
**Save** applies the changes and **Cancel** discards them. Choose a Kitchen
currency before pricing. Zero is a price. Clearing the field removes it.
If pricing changed elsewhere, reload before reapplying the edit.
An offering can appear in several sections. Removing the
last section reference returns it to Unassigned with its price intact.

Preview and the public page share the
[customer renderer](../../../packages/extensions/fireux-kitchens/entities/Menu/components/Customer.vue).
Both show saved data. Changes to a published Menu are live on the next read.

A signed-in operator can publish a populated Menu, open or copy
`/menu/<kitchenId>/<menuId>`, and withdraw it. Kitchen visibility is separate.
The customer page requires no sign-in. Each request reads current saved
content. Withdrawal makes subsequent requests unavailable. See the
[Menu contract](../../../docs/concepts/family-menu.md#publication-and-customer-access).

## Development studies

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
