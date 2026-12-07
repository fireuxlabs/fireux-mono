<!-- projects/misebox/misebox-app/README.md -->
# Misebox App

Misebox composes the native FireUX Core App, Ecosystem, Auth, User and AppUser
experiences. It adds `fireux-kitchens/layer` for [Kitchen](../../../packages/extensions/fireux-kitchens/README.md).
Users can list and open their authorized Kitchens and create one on a writable
target. AppUser membership is independent of Kitchen ownership. Misebox is operational-first and is the
first implementation of the [shared Workspace page convention](../../../docs/concepts/workspace.md#app-experiences-and-page-structure).
The [home page](app/pages/index.vue) and `/workspace` inherit the
[shared Workspace layout](../../../packages/extensions/fireux-workspace/README.md).
They currently display its Hello World checkpoint. Operator onboarding and
Workspace pages are paused. The account page, Kitchen directory, public Menu
and Collection routes remain separate.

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

From **Menus** in the Kitchen Workspace, create a named private draft and
choose existing KitchenItems. Move or remove placements, and set or clear
each selling price. Configure the operating currency in Kitchen Overview
before setting prices. Historical Menu lists remain available for inspection.

Choose **Publish** in the editor, then **Copy link** or **Open public Menu**.
Guests can open `/menu/<kitchenId>/<menuId>` without signing in. The public
page shows the saved MenuItem prices with Kitchen currency and refreshes
every five seconds while visible. Saving an edit updates the same Menu.
**Unpublish** makes the same link unavailable again when publication is enabled.


## Collection service

From **Services**, choose one or more published Menus from the current
Kitchen and enable **Collection**. Save, then open the customer entrance.
Disabling Collection withdraws its guest link. The entrance only lists
linked Menus that are still published. Direct published Menu links keep
working independently.

Collection means pickup from the Kitchen. Guests choose a linked Menu, add
priced Items to a basket, and provide a name and phone number. Orders are
ASAP and payment is due on collection. The receipt shows the Order reference.
The Kitchen owner sees incoming Orders under **Orders**. Guest Order submission
remains gated. Order status changes and online payment remain future work.

## Item presentation

Both Item entry points use `useKitchenWorkspace(id).capabilities.items`.
The collection offers Pill and Card views. When Item editing is enabled, the
same Kitchen-owned form creates and updates canonical Items. Name is required.
Description and classification are optional.

The App composes the shared Misebox Item Detail and presents existing amounts
as **Previously recorded price** when present, including zero. The form sends
identity fields only. Culinary fields display as unavailable until supplied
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
