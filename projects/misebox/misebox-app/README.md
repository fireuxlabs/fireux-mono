<!-- projects/misebox/misebox-app/README.md -->
# Misebox App

Misebox composes the native FireUX Core App, Ecosystem, Auth, User and AppUser
experiences. It adds `fireux-kitchens/layer` for [Kitchen](../../../packages/extensions/fireux-kitchens/README.md).
Users can create, list and open their own Kitchens. AppUser membership is
independent of Kitchen ownership. Misebox is operational-first and is the
first implementation of the [shared Workspace page convention](../../../docs/concepts/workspace.md#app-experiences-and-page-structure).
The landing selects the native `workspace` layout and renders
[`KitchenWorkspaceIndex`](app/Kitchen/components/Workspace/Index.vue). It uses
`KitchenCollection` for the authorized list and creation, saves the
selection, and navigates to `/workspace` when a Kitchen opens. Each selected
Workspace page renders its detail or collection directly into the Dashboard
panel. The selected and direct Kitchen routes use the same native layout and
sidebar. Collections use the selected Kitchen in `/workspace` and the URL's
Kitchen on direct Kitchen routes. Items are under Menus.
The App layout uses `useKitchenWorkspace(id)` and shares the authorized
`useKitchen({ id })` record with Kitchen Detail.
The layout and pages are keyed by account and Kitchen. The Kitchen switcher uses
the authorized collection for its choices and sits above the User menu in the
native sidebar footer. The menu uses the existing Auth session and offers
Account and Sign out. Signed-out visitors see the Account link.


| Route | Composition |
| --- | --- |
| `/` | Workspace landing with the authorized Kitchen list, sign-in and development creation |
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
| `/workspace/items` | Selected Kitchen Items and development emulator creation |
| `/workspace/items/[itemId]` | Selected Kitchen item detail |
| `/workspace/services` | Selected Kitchen Services and development emulator Collection setup |
| `/workspace/orders`, `/kitchens/[id]/orders` | Incoming Collection Orders for the Kitchen owner |
| `/kitchens` | Read-only directory of Kitchens available to the signed-in account |
| `/kitchens/[id]` | Overview with account-scoped Kitchen detail |
| `/workspace/menus`, `/kitchens/[id]/menus` | Historical Menu list and private draft creation on the development emulator |
| `/workspace/menus/[menuId]`, `/kitchens/[id]/menus/[menuId]` | Private draft editor on the development emulator |
| `/kitchens/[id]/items` | Direct Kitchen Items and development emulator creation |
| `/kitchens/[id]/items/[itemId]` | Item detail with basic editing on the development emulator |
| `/kitchens/[id]/services` | Direct Kitchen Services and development emulator Collection setup |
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

From **Menus** in the Kitchen Workspace, create a named private draft and
choose existing KitchenItems. Move or remove placements, and set or clear
each selling price. Configure the operating currency in Kitchen Overview
before setting prices. The editor is available on the owner-scoped development
emulator. Historical Menu lists remain available for inspection.

Choose **Publish** in the editor, then **Copy link** or **Open public Menu**.
Guests can open `/menu/<kitchenId>/<menuId>` without signing in. The public
page shows the saved MenuItem prices with Kitchen currency and refreshes
every five seconds while visible. Saving an edit updates the same Menu.
**Unpublish** makes the same link unavailable again. This phase uses the
existing Misebox development emulator boundary.


## Collection service

From **Services**, choose one or more published Menus from the current
Kitchen and enable **Collection**. Save, then open the customer entrance.
Disabling Collection withdraws its guest link. The entrance only lists
linked Menus that are still published. Direct published Menu links keep
working independently.

Collection means pickup from the Kitchen. Guests choose a linked Menu, add
priced Items to a basket, and provide a name and phone number. Orders are
ASAP and payment is due on collection. The receipt shows the Order reference.
The Kitchen owner sees incoming Orders under **Orders**. This slice uses the
existing development emulator. Order status changes and online payment remain
future work.

## Item presentation

Both Item entry points use `useKitchenWorkspace(id).capabilities.items`.
On the development emulator, an owner can choose **Add Item** from the
collection. Name is required. Description and classification are optional.
Creation opens the saved Item. The same Kitchen-owned form edits those fields
on canonical Items. The collection offers Pill and Card views.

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

Set `NUXT_FIREBASE_PROJECT_ID=misebox-78f9c`,
`NUXT_FIREBASE_DATABASE_ID=misebox` and `NUXT_FIREBASE_LIVE_READS=true`
in the App's local `.env`. Use the real browser Auth registration from
`env.defaults`, leave the Auth emulator URL blank, and run without the
Firebase emulator host variables. The server uses local Application Default
Credentials for reads. Sign in at `/` and open `/workspace/`.
The local server checks the signed-in account’s Kitchen access and leaves
creation disabled. Items, Menus and Services use the same selected-Kitchen access
check as the overview. Items and Services prefer the current collections and
inspect historical records when those collections are empty. The Workspace shows
Overview, Menus and Services. Items is available from Menus.

Items uses the Kitchen-scoped Item reader. The live preview shows basic Item
fields, including saved images on detail and a recorded price amount when
present. Saved currency remains available through the Item reader.

## Local Kitchen development

Start the dedicated emulators from this App's directory:

```sh
firebase emulators:start --config firebase.emulator.json --project demo-misebox --only auth,firestore
```

Seed an active App `apps/misebox-app` with `ecosystem_id: misebox`, and
an active `ecosystems/misebox` document in `demo-misebox/user-provisioning`.
Use fictitious data. See the [FireUX App fixture procedure](../../fireux/fireux-app/README.md#local-development)
for the emulator REST request pattern.

From the repository root, set the local infrastructure for the Misebox
dev command. Runtime values can also come from the App's local `.env`.

```sh
FIRESTORE_EMULATOR_HOST=127.0.0.1:21751 \
FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:21755 \
NUXT_FIREBASE_PROJECT_ID=demo-misebox \
NUXT_FIREBASE_EMULATOR_PROJECT_ID=demo-misebox \
NUXT_FIREBASE_DATABASE_ID=user-provisioning \
NUXT_PUBLIC_KITCHEN_ITEM_EMULATOR_DATABASE=user-provisioning \
NUXT_PUBLIC_FIREBASE_AUTH_API_KEY=demo-key \
NUXT_PUBLIC_FIREBASE_AUTH_AUTH_DOMAIN=localhost \
NUXT_PUBLIC_FIREBASE_AUTH_PROJECT_ID=demo-misebox \
NUXT_PUBLIC_FIREBASE_AUTH_EMULATOR_URL=http://127.0.0.1:21755 \
pnpm --dir projects/misebox/misebox-app dev
```

Open [Misebox on port 3001](http://127.0.0.1:3001). Create a FireUX User profile
with a test account before creating a Kitchen. The server requires the
`demo-misebox/user-provisioning` development target for Kitchen creation.
The Item create and update handlers still require this target and verified
Kitchen ownership. On that target, create from the collection and edit from
canonical Item detail.

The Item listener opt-in uses the named provisioning database and the dedicated
[owner-only emulator Rules](firestore.emulator.rules). Seed clean canonical
`kitchens/{kitchenId}/items/{itemId}` documents. Detail and Collection receive
changes through VueFire after the existing Nitro save. Omit the opt-in for the
Nitro reader, including inspection of legacy Dishes. The opt-in applies only to
the local demo project with the Auth and Firestore emulators above.
