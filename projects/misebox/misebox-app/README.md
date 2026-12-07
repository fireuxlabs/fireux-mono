<!-- projects/misebox/misebox-app/README.md -->
# Misebox App

Misebox composes the native FireUX Core App, Ecosystem, Auth, User and AppUser
experiences. It adds `fireux-kitchens/layer` for [Kitchen](../../../packages/extensions/fireux-kitchens/README.md).
Users can list and open their authorized Kitchens and create one on a writable
target. AppUser membership is independent of Kitchen ownership. Misebox is operational-first and is the
first implementation of the [shared Workspace page convention](../../../docs/concepts/workspace.md#app-experiences-and-page-structure).
The [home page](app/pages/index.vue) opens the native `workspace` layout with
Core's sign-in or User Detail. A saved User profile reveals the App membership
step. A saved membership reveals the authorized Kitchen list and creation
availability. The existing forms remain in the Workspace. Opening a Kitchen
takes the operator to `/workspace`. Each Kitchen Workspace page renders its
detail or collection directly into the Dashboard panel. Collections use the
selected Kitchen in `/workspace` and the URL's Kitchen on direct Kitchen
routes. Items are under Menus.
The App layout uses `useKitchenWorkspace(id)` and shares the authorized
`useKitchen({ id })` record with Kitchen Detail.
The layout and pages are keyed by account and Kitchen. The Kitchen switcher uses
the authorized collection for its choices and sits above the User menu in the
native sidebar footer. The menu uses the existing Auth session and offers
Account and Sign out. Signed-out visitors see the Account link.


| Route | Composition |
| --- | --- |
| `/` | Workspace sign-in, User profile, App membership and Kitchen selection |
| `/account` | App and Ecosystem identity, explicit sign-in, User profile and App membership |
| `/docs/components` | Development-only component Library |
| `/docs/components/item` | Shared FireUX Item model, Pill, Card and Detail |
| `/docs/components/misebox-item` | Shared hospitality presentation with Kitchen, Supplier and name-only examples |
| `/docs/components/kitchen` | Kitchen example and link to its owned KitchenItem |
| `/docs/components/kitchen/item` | Canonical KitchenItem and illustrative historical amount |
| `/docs/components/menu` | Menu organization and link to MenuItem placements |
| `/docs/components/menu/item` | MenuItem packets, placement prices and selected Detail |
| `/workspace` | Selected Kitchen overview and switcher |
| `/workspace/menus` | Selected Kitchen menus |
| `/workspace/items` | Selected Kitchen Items |
| `/workspace/items/[itemId]` | Selected Kitchen item detail |
| `/workspace/services` | Selected Kitchen Services |
| `/workspace/orders`, `/kitchens/[id]/orders` | Incoming Collection Orders for the Kitchen owner |
| `/kitchens` | Read-only directory of Kitchens available to the signed-in account |
| `/kitchens/[id]` | Overview with account-scoped Kitchen detail |
| `/workspace/menus`, `/kitchens/[id]/menus` | Historical and canonical Menu list |
| `/workspace/menus/[menuId]`, `/kitchens/[id]/menus/[menuId]` | Private draft detail |
| `/kitchens/[id]/items` | Direct Kitchen Items |
| `/kitchens/[id]/items/[itemId]` | Item detail |
| `/kitchens/[id]/services` | Direct Kitchen Services |
| `/collection/[kitchenId]` | Guest entrance for an enabled Collection setup |
| `/collection/[kitchenId]/menus/[menuId]` | Guest basket and Order submission for one linked Menu |

The selected Workspace sidebar shows destinations for the authorized current
Kitchen. Items appears under Menus and keeps its own URL.

Misebox keeps the selected Kitchen ID with the verified account UID in
session storage for the current tab. The selection survives reloads, clears on
sign-out or account changes, and is checked against the authorized Kitchen
collection. Kitchen APIs independently authorize each protected request. The
Workspace navigation stays within the selected Kitchen’s nested routes. Direct
Kitchen-ID routes remain available and share the existing views.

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

The editor and guest Menu use the [Digital Menu pilot binding](#digital-menu-pilot).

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

## Local read-only Misebox

[`firebase.config.ts`](firebase.config.ts) supplies the browser registration
and private Firestore target. Core installs Auth and VueFire once. Run
`pnpm --filter misebox-app dev` and open [port 3001](http://127.0.0.1:3001).
For authorized hosted inspection, set `NUXT_FIREBASE_LIVE_READS=true` and use
local Application Default Credentials. Leave the Firebase emulator host
variables unset.

The server verifies Kitchen access and uses the Kitchen-scoped Nitro reader
for Items. Workspace mutations, profile provisioning, guest publication and
Order submission remain gated on this hosted inspection binding.

### Digital Menu pilot

The isolated binding proposed in [firebase.config.ts](firebase.config.ts) is
`misebox-78f9c / digital-menu`. The existing `misebox` database remains the
inspection default. The pilot needs deny-by-default browser Rules, reviewed
Nitro runtime IAM, and the configured App and Ecosystem identity records.
Kitchen creation and acquisition use verified ownership on the pilot. The
inspection database continues to use membership-stamped grants.

On an approved pilot, set `NUXT_FIREBASE_DATABASE_ID` and
`NUXT_PUBLIC_FIREBASE_CLIENT_DATABASE_ID` to the same approved database and
explicitly enable `NUXT_FIREBASE_LIVE_READS`. Profile, membership, Kitchen,
Item and Menu commands also require `NUXT_FIREBASE_PILOT_WRITES`.
Published Menu reads require `NUXT_FIREBASE_PILOT_PUBLIC_READS` independently.
Collection and Orders retain their previous restrictions.
