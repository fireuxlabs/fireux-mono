<!-- projects/misebox/misebox-app/README.md -->
# Misebox App

Misebox composes native FireUX Core App admission, Auth and AppUser
experiences. It adds `fireux-kitchens/layer` for [Kitchen](../../../packages/extensions/fireux-kitchens/README.md).
The [homepage](app/pages/index.vue) and [Workspace page](app/pages/workspace/index.vue)
both show the Kitchen, or offer Account sign-in and an explicit guest session.
Guests can save their Kitchen from Account by linking Google to the same UID.
Registration enables publication. If Google already belongs to another account,
stay as guest or try another account. Confirming a switch can permanently lose
access to guest work. It does not transfer the Kitchen.
Create Kitchen establishes missing membership before requesting the first
Kitchen. Direct capability entry never provisions and links back to
the Workspace when needed. The first Kitchen reference
supplies reactive scope through `useKitchenWorkspace()`. Personal account
content lives at `/account`. The old scoped Item and Menu pages direct operators
to the Workspace.

## Kitchen operations

The landing displays the saved Kitchen name and description. The Sidebar
shows the Kitchen and account. [Overview](app/pages/workspace/overview.vue)
lists Workspace references. Items and Menus retain their scoped Collection
and Detail pages. Menu Studio supports one-time currency setup.

### Deferred destinations

The Kitchen directory, explicit Kitchen inspection, Identity & Brand, Settings,
Team, Bookings, Prep & Production, Stock & Purchasing, Food Safety, Equipment,
Finance and Reports render headings only. The original editors and Shift
components remain available in the Kitchen package. Before restoring a page,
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

New Kitchens receive Food (`food`), Drinks (`drinks`) and Merchandise
(`merchandise`) in that order. Each starts empty and unpublished. The Kitchen,
membership reference and three Menu documents are created in one transaction.
The document ID alone determines default identity and order. Operators can edit appearance independently for each Menu. Default names
remain fixed. There is no Menu deletion operation.
Default Menus follow Item categories on each read. Uncategorised Items stay
out. Order and prices survive category changes. Published defaults can show
an empty Menu at the same URL. Only existing custom Menus have a picker and
manual removal. There is no standalone creation route. Existing Kitchens receive no backfill.


The [Items page](app/pages/workspace/items/index.vue) renders
[KitchenItemCollection](../../../packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Collection.vue).
The [Menus page](app/pages/workspace/menus/index.vue) renders KitchenMenuCollection.
Each cover opens Menu Studio. Counts represent distinct active offerings, including unassigned ones. Category labels reflect the underlying Items.
The status button manages publication independently.
Both Collections consume Kitchen scope directly.
Item Collection reads and creates. Item Detail reads and edits. Choose Food, Drinks or Merchandise
when creating an Item. List and Grid use alphabetical order. Search matches
names and descriptions within any selected category. Uncategorised appears only for
catalogues with missing classifications. Those Items remain editable without
selecting a category. Menus own offerings and pricing. Removing an offering preserves the Item. The [Toolbar](../../../packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Toolbar.vue)
controls search, categories and layout. Compact toolbars expand search on
demand. Escape clears the query. Wide lists preview the selected Item.
Returning to the catalogue restores the view within the same account and Kitchen.
[Item Detail](../../../packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Detail.vue)
lists each offering with its prices under **Appears on**. Each link opens
the matching offering in Menu Studio. Use **Save Item** to confirm changes.
Editing identity or category can immediately change published Menus.

[Menu Detail](../../../packages/extensions/fireux-kitchens/entities/Menu/components/Detail.vue)
reuses the default Menu catalogue or acquires one Item Collection for a custom
Menu. [Menu Studio](../../../packages/extensions/fireux-kitchens/entities/Menu/components/Studio.vue)
shows a section index on wide screens and a selector with previous/next
controls in compact layouts. Choose **Edit offering** under the row actions
to change its name, sections, pricing and extras. Select multiple sections to
share the same offering. Choose **Another offering** for an independent sale
of the same preparation. Removing a section moves only its otherwise unlinked
offerings to Unassigned. Prices survive.

Save a single price inline with Enter or the save action. Named options
each require a full selling price. Extras add to that amount. Save the
offering to apply these changes together.
Equivalent amounts such as 4 and 4.00 need no save. Erase the amount and
confirm to clear it. Escape cancels a price edit. A failed save leaves the
draft available for retry until the Menu confirms the offering has left or switched to options.
Unsaved edits are local to Studio and appear in the preview. Save or discard
them before registering. If an Item leaves the Menu, Studio clears its price
draft and preserves edits to other Items. Preview and the public page share the
[customer renderer](../../../packages/extensions/fireux-kitchens/entities/Menu/components/Customer.vue).
Only saved data can reach the public page.

A signed-in operator can publish a populated Menu, open or copy
`/menu/<kitchenId>/<menuId>`, and withdraw it. Kitchen visibility is separate.
The customer page requires no sign-in. Each request reads current saved
content. Withdrawal makes subsequent requests unavailable. See the
[Menu contract](../../../docs/concepts/family-menu.md#publication-and-customer-access).

## Development studies

The development-only [Item reference](app/pages/docs/components/item.vue)
demonstrates the Core Item model and presentation with a Margherita fixture.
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
Item by ID. Its Lunch and Evening offerings supply CHF 12 and CHF 16
respectively in both the listing and the selected Detail.

## Local Firebase connection

[`firebase.config.ts`](firebase.config.ts) configures the browser registration
and private Firestore target for `misebox-78f9c / misebox`. Core installs Auth
and VueFire once. Run `pnpm --filter misebox-app dev` and open
[port 3001](http://127.0.0.1:3001). Nitro uses Application Default Credentials.

Local development normally targets the configured database. Use isolated
Firebase emulators for mutation tests. The Kitchen API checks the exact
Workspace reference. It does not independently verify an owner field.
