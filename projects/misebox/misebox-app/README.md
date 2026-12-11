<!-- projects/misebox/misebox-app/README.md -->
# Misebox App

Misebox composes the native FireUX Core App, Ecosystem, Auth, User and AppUser
experiences. It adds `fireux-kitchens/layer` for [Kitchen](../../../packages/extensions/fireux-kitchens/README.md).
Users can list and open their authorized Kitchens. AppUser membership is
independent of Kitchen ownership. Misebox is operational-first and is the
first implementation of the [shared Workspace page convention](../../../docs/concepts/workspace.md#app-experiences-and-page-structure).
The [Workspace entrance](app/pages/workspace/index.vue) is available at `/workspace`
and at its native alias `/`. It renders the shared Workspace shell with the
account identity in the sidebar. The entrance is available before a Kitchen
ID is available. `useKitchenWorkspace()` resolves the first Kitchen in AppUser `myKitchens` and
renders its name in the navbar and its DetailCard in the main panel.
The read-only [Menu Collection](app/pages/workspace/menus/index.vue) at
`/workspace/menus` uses `useKitchenMenuWorkspace()` to list the selected Kitchen's
Menus. The native Menu Detail route at `/workspace/menus/:menuId` uses the same
Workspace context and the existing manager-authorised Menu read.
The read-only [Service Collection](app/pages/workspace/services/index.vue) uses
`useKitchenServiceWorkspace()` to match the selected Kitchen's saved settings
from `offerings` to Misebox's eight Service capabilities. It shows configuration
states, linked Menu names and saved interaction settings. A capability without
a saved setup can be viewed in the catalogue.
The read-only Kitchen Item Collection
at `/workspace/menus/items` and the Item Detail page both use `useKitchenItemWorkspace()`.
Item links open `/workspace/menus/items/:itemId`. Authorised managers can edit
native Items and change availability from the Detail. The seven capability
sections remain placeholders.
The [Misebox AppUser model](entities/AppUser/server/app-user.fields.ts) stores
`myKitchens` as an array of Kitchen IDs on the existing membership document.
New memberships store an empty array. AppUser Detail requires the stored field.
The Kitchen directory lives at `/kitchens`. Direct Kitchen detail and management
pages share the Workspace layout. Personal account content lives at `/account`.

In development, the Kitchen directory can compare the signed-in account’s
Kitchen documents, the directory API response, and the native model. The raw read
is limited to the existing Misebox database and the account’s verified Kitchen
grants within the configured deployment scope. The alignment preview shows
proposed additions, unresolved fields, and dispositions for saved properties.
It preserves the original inspection output and performs no writes.

The [Item and service review](../../../docs/audits/2026-11-29-misebox-item-and-service-review.md)
records the historical models, dependency map and preview boundaries.
The [Workspace direction](../../../docs/audits/2026-11-30-misebox-workspace-direction.md)
records the agreed product hierarchy and how it was reconciled with discovery.

## Menu management and publication

The editor and guest Menu use the [configured Misebox database](#local-firebase-connection).

Kitchen creation and editing, Item creation, Menu draft creation, placement and
price editing, and publishing or unpublishing are paused in the native Workspace.
Saved Menus remain available through the existing authorized reads. Guests can
open published Menus at `/menu/<kitchenId>/<menuId>` without signing in. The
public page shows saved prices with Kitchen currency and refreshes while visible.


## Collection service

**Services** shows saved Collection settings. Changing linked Menus or enabling
and disabling the entrance is paused. An existing customer entrance still
lists its linked Menus that are currently published.

Collection means pickup from the Kitchen. Guests choose a linked Menu, add
priced Items to a basket, and provide a name and phone number. Orders are
ASAP and payment is due on collection. The receipt shows the Order reference.
The Kitchen owner sees incoming Orders under **Orders**. Guest Order submission
remains gated. Order status changes and online payment remain future work.

## Item presentation

The Item entry points still call the former Kitchen capability and require
consumer alignment with the Workspace Foundation reference. The collection
view offers Pill and Card views.

The App composes the shared Misebox Item Detail and presents existing amounts
as **Previously recorded price** when present, including zero. Culinary fields
display as unavailable until supplied
by an owning model. Detail and Card display an existing safe HTTPS image,
with a placeholder when unavailable. Native Item management has no image write
control.

The development-only [Item reference](app/pages/docs/components/item.vue)
demonstrates the Core Item model and presentation with a Margherita fixture.
The [Misebox Item study](app/pages/docs/components/misebox-item.vue) uses the
[native ecosystem Detail and presentation contract](../../../packages/ecosystem/fireux-misebox/README.md#misebox-item).
It compares two Margheritas from Kitchen and Supplier and a name-only
example. The optional culinary information includes classification, culinary
source, ingredients, explicit allergen statuses, and nutrition with a serving
or quantity basis. Production and procurement stay in their respective
example content. The App supplies all fixtures.

The [KitchenItem study](app/pages/docs/components/kitchen/item.vue) and the
[MenuItem study](app/pages/docs/components/menu/item.vue) share a fixture for one
unpriced Tortilla de Patata KitchenItem. The Lunch Menu placement supplies
CHF 12 and the Evening Menu placement supplies CHF 16. Each placement's
selling price is used in the listing and in Detail after selection. The
KitchenItem supplies identity and culinary information. Production economics
belong to the Kitchen context, while Core Item retains generic optional price
support. Customer detail acquisition will need its own access boundary and
must retain the selected MenuItem's selling price.

The KitchenItem study illustrates the **Previously recorded price** label used
in the Workspace.

Kitchen owns its operating currency. Existing stored currency fields remain
readable during the transition. Menu visibility should be a boolean. Item
identity can synchronize to MenuItems, which keep independent selling prices
and share the Item image reference. The synchronization mechanism remains open.

## Local Firebase connection

[`firebase.config.ts`](firebase.config.ts) configures the browser registration
and private Firestore target for `misebox-78f9c / misebox`. Core installs Auth
and VueFire once. Run `pnpm --filter misebox-app dev` and open
[port 3001](http://127.0.0.1:3001). Nitro uses Application Default Credentials.

The Workspace reads owned Kitchens and retains read access through valid
historical grants. Kitchen management requires ownership. Guest Menu and
Collection paths use the existing publication and Service eligibility checks.
