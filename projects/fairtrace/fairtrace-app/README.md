# FairTrace

FairTrace is a native FireUX App for independent tracing and investigation
agencies. Use fictional data only.

## Launch

Run `pnpm dev:fairtrace` from the repository root. VS Code uses the same native
Nuxt command. The local App uses hosted Firebase. Opening the Workspace can
create a real anonymous account, AppUser and Agency.

- [Home](http://127.0.0.1:3037/) and [Workspace](http://127.0.0.1:3037/workspace)
  share one entrance. It restores the selected Agency or creates the first
  one when acquisition succeeds with no references.
- [Overview](http://127.0.0.1:3037/workspace/overview) mounts the Agency
  footer and can establish the first Agency.
  [Account](http://127.0.0.1:3037/account) does not provision an Agency.

## Ownership and checks

The [App](nuxt.config.ts) composes [Core](../../../packages/core/fireux-core/README.md),
[Agency](../../../packages/extensions/fireux-agencies/README.md) and
[Workspace](../../../packages/extensions/fireux-workspace/README.md).
The [ecosystem](../../../packages/ecosystem/fireux-fairtrace/README.md)
owns project `fairtrace-ecosystem`. The App reads its registered Web App ID
from `NUXT_FIREBASE_APP_ID` in its [Firebase configuration](firebase.config.ts).
Core uses Application Default Credentials for the named `fairtrace` database.
Admission requires an active global `apps/fairtrace-app` record with
`ecosystem_id` set to `fairtrace`.

```sh
pnpm --dir projects/fairtrace/fairtrace-app exec nuxt typecheck
pnpm --dir projects/fairtrace/fairtrace-app build
```

The [Agency integration test](../../../packages/extensions/fireux-agencies/README.md)
requires explicit authorisation for hosted test data.
