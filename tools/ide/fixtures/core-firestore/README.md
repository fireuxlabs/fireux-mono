<!-- tools/ide/fixtures/core-firestore/README.md -->
# Core Firestore emulator proof

This Nuxt fixture extends the Core layer. Its data, Rules, Auth accounts and
Nitro command are disposable and scoped to `demo-fireux-foundation` and its
named `foundation` database.

Start the Firebase emulators from this directory with a supported Java
runtime.

```sh
firebase emulators:start --only auth,firestore --project demo-fireux-foundation
```

From the repository root, start the fixture.

```sh
FIRESTORE_EMULATOR_HOST=127.0.0.1:18754 \
FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:19098 \
pnpm exec nuxt dev tools/ide/fixtures/core-firestore --host 127.0.0.1 --port 18755
```

Open `http://127.0.0.1:18755` and click **Run checks**. The fixture owns its
browser and Admin SDK connections. It requires the demo project and the
loopback endpoints above. The test exercises document and collection reads,
both SDKs' CRUD, Nitro token verification, VueFire delivery of trusted writes,
and switching between two accounts. The fixture checks signed-out denial, cross-account
read/write denial, and invalid update rejection. Owner access comes from the
verified UID in the path. The only allowed record field is a bounded string.
Stopping the emulators discards the test accounts and data.

## Routing checks

Seed the same synthetic document path with a different value in each
database. Keep the CLI configuration's single Rules entry. The tested CLI
ignores Rules when there are multiple database entries. The routing markers
exercise SDK database selection, and the CRUD checks exercise the restricted
`foundation` path.

```sh
for database in '(default)' foundation foundation-alt; do
  curl -fsS -X PATCH \
    "http://127.0.0.1:18754/v1/projects/demo-fireux-foundation/databases/$database/documents/routing/probe" \
    -H 'Authorization: Bearer owner' -H 'Content-Type: application/json' \
    -d "{\"fields\":{\"value\":{\"stringValue\":\"$database\"}}}"
done
```

Set `NUXT_FIREBASE_DATABASE_ID` and `NUXT_PUBLIC_FIXTURE_FIREBASE_DATABASE_ID`
to the same target before starting Nuxt. Open
`http://127.0.0.1:18755/?routing=1` for the browser and Nitro marker reads.
Run with `(default)` and `foundation-alt`. With `invalid/database` the
browser reports an invalid target during initialization and
`GET /api/routing-probe` returns 503.
