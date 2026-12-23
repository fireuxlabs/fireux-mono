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
The first Kitchen reference supplies reactive scope through `useKitchenWorkspace()`.
Server operations enforce Kitchen authority.
[Editor lifecycle isolation](../../../docs/roadmaps/fireux-priorities.md#release-and-verification-gates)
remains a release requirement. Personal account
content lives at `/account`. The old scoped Item and Menu pages direct operators
to the Workspace.

## Kitchen operations

Workspace home lets the operator edit the Kitchen name and description.
The sidebar shows the Kitchen and account. Menus and Items appear alongside
the other [shared navigation](../../../packages/extensions/fireux-workspace/README.md)
links and remain active on their respective Detail pages. Misebox owns the
[Workspace theme](app/assets/css/main.css) scoped to `.workspace-layout`.
[Overview](../../../packages/extensions/fireux-workspace/app/pages/workspace/overview.vue)
lists Workspace references. Menu Detail supports one-time currency setup.

### Deferred destinations

The Kitchen directory, explicit Kitchen inspection, Identity & Brand, Settings,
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

## Menu management and publication

New Kitchens start without Menus. Choose **New Menu** then **Create blank Menu**
or **Upload existing Menu**. Select PDFs and photos together or add them
one at a time. On touch devices, **Take photo** adds another page.
Remove unwanted files, then choose **Import Menu**. The browser reads
the files in the order shown as one unpublished draft, up to
eight pages total and 12 MB per file. Files stay on the device. **View Menu**
opens Studio. Selecting the same files in the same order reopens the draft.

You can add Food, Drinks and Merchandise together before or after creating
individual Menus. Import copies offerings once to existing empty Food and
Drinks drafts when each name has a single match. Their prices and options
are independent. Availability follows the shared Kitchen Item.

The [Items page](app/pages/workspace/items/index.vue) renders
[KitchenItemCollection](../../../packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Collection.vue).
The [Menus page](app/pages/workspace/menus/index.vue) renders KitchenMenuCollection.
Each cover opens Menu Detail for editing and publication.
Both Collections consume Kitchen scope directly.
Creating an Item in the catalogue leaves it unassigned. In Menu Detail,
**Create first Item** and **New Item** save the Item and its MenuItem
together in the open Menu. Any Menu can include any category.
Use the availability switch in **Items** or on an Item’s Detail page to mark
it **Sold out** or **Available** across all Menus. Menu Studio and preview
show the saved state. Refresh an open customer Menu to see it. No need to
republish or reconfigure the offering.

Search matches names and descriptions in the alphabetical list. Existing
Items without a category remain editable. Removing a MenuItem preserves the Item.
[Item Detail](../../../packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Detail.vue)
lists each MenuItem with its prices under **Appears on**. Each link opens
the matching MenuItem in Menu Detail. Use **Save Item** to confirm changes.
Changing category leaves saved MenuItems intact.

[Menu Detail](../../../packages/extensions/fireux-kitchens/entities/Menu/components/Detail.vue)
acquires the Menu and Kitchen Item catalogue independently.
Studio opens on **All**, showing the Menu in section order, followed by any
unassigned offerings. The section picker filters the list. A link from an
Item opens the relevant section and focuses its offering. For generated IDs,
Studio links use the Menu name and a short ID from the current Kitchen.
Existing full-ID links still work. Customer links are unchanged.
Choose **Edit MenuItem** under the row actions
to change its name, sections, pricing and extras. Select multiple sections to
share the same MenuItem. Choose **Another MenuItem** for an independent sale
of the same preparation. Removing a section moves only its otherwise unlinked
MenuItems to Unassigned. Prices survive.

If the Kitchen has no currency, choose and confirm it above the MenuItems
or in **Edit MenuItem**. This sets the currency once for the whole Kitchen.
Save a single price inline with Enter or the save action. Named options
each require a full selling price. Extras add to that amount. Save the
MenuItem to apply these changes together.
Equivalent amounts such as 4 and 4.00 need no save. Erase the amount and
confirm to clear it. Escape cancels a price edit. A failed save leaves the
draft available for retry until the Menu confirms the MenuItem has left or switched to options.
Save or discard draft changes before registering.
Preview and the public page share the
[customer renderer](../../../packages/extensions/fireux-kitchens/entities/Menu/components/Customer.vue).
Only saved data can reach the public page.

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

[`firebase.config.ts`](firebase.config.ts) configures the browser registration
and private Firestore target for `misebox-78f9c / misebox`. Core installs Auth
and VueFire once. Run `pnpm --filter misebox-app dev` and open
[port 3001](http://127.0.0.1:3001). Nitro uses Application Default Credentials.

Local development normally targets the configured database. Defer mutation tests
while emulators are prohibited. The Kitchen API checks the exact
Workspace reference. It does not independently verify an owner field.
