# Misebox App

Misebox composes the native FireUX Core App, Ecosystem, Auth, User and AppUser
experiences. It adds `fireux-kitchens/layer` for [Kitchen](../../../packages/extensions/fireux-kitchens/README.md).
Users can create, list and open their own Kitchens. AppUser membership is
independent of Kitchen ownership.
The `fireux-workspace/layer` layout frames the selected Kitchen. The
App owns the route and the Kitchen Detail component owns acquisition.

| Route | Composition |
| --- | --- |
| `/` | App and Ecosystem identity, account, User profile and App membership |
| `/workspace/` | Opens the selected La Tap Berne Kitchen at its Overview route |
| `/kitchens` | Redirects to the Workspace entry |
| `/kitchens/[id]` | Overview with account-scoped Kitchen detail |
| `/kitchens/[id]/menus` | Menu format and recorded publication status, with access to Items |
| `/kitchens/[id]/items` | Item collection, with creation available in the authorized Misebox emulator |
| `/kitchens/[id]/items/[itemId]` | Item detail, with identity and selling-terms editing in the authorized Misebox emulator |
| `/kitchens/[id]/services` | Saved service configuration and interactions |

The [Item and service review](../../../docs/audits/2026-11-29-misebox-item-and-service-review.md)
records the historical models, dependency map and preview boundaries.
The [Workspace direction](../../../docs/audits/2026-11-30-misebox-workspace-direction.md)
records the agreed product hierarchy and how it was reconciled with discovery.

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

Items uses the Kitchen-scoped Item reader. The live preview displays saved
images, base prices and choices when present. A bare amount is shown with
unspecified currency. Read access does not enable Item writes.
On the Items collection, **Preview new item form** opens a blank local draft
with creation disabled.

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
NUXT_FIREBASE_DATABASE_ID=user-provisioning \
NUXT_PUBLIC_FIREBASE_AUTH_API_KEY=demo-key \
NUXT_PUBLIC_FIREBASE_AUTH_AUTH_DOMAIN=localhost \
NUXT_PUBLIC_FIREBASE_AUTH_PROJECT_ID=demo-misebox \
NUXT_PUBLIC_FIREBASE_AUTH_EMULATOR_URL=http://127.0.0.1:21755 \
pnpm --dir projects/misebox/misebox-app dev
```

Open [Misebox on port 3001](http://127.0.0.1:3001). Create a FireUX User profile
with a test account before creating a Kitchen. The server requires the
`demo-misebox/user-provisioning` development target for Kitchen creation.
The same target lets the verified Kitchen owner create or edit an Item’s
name, description, kind and selling terms. A priced Item uses an explicit
currency and either a fixed price or a group of full-price options. Additional
choices can add to either price. An Item can also remain unpriced.
Saving identity alone preserves the selling terms. Legacy flat choices and
malformed saved terms require a separate review before pricing can be edited.
Item updates preserve document identity, media and relationships.
