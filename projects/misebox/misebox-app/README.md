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
| `/kitchens` | Owned Kitchens and explicit creation |
| `/kitchens/[id]` | Workspace with owner-checked Kitchen detail |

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
