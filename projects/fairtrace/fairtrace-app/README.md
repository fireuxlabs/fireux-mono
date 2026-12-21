<!-- projects/fairtrace/fairtrace-app/README.md -->
# FairTrace

FairTrace is a native FireUX App for independent tracing and investigation
agencies. Use fictional data only.

## Launch

Run `pnpm dev:fairtrace` from the repository root. VS Code uses the same native
Nuxt command. The local App uses hosted Firebase. Opening any page can
create a real anonymous account. Workspace entry never creates an AppUser or Agency.

- [Home](http://127.0.0.1:3037/) and [Workspace](http://127.0.0.1:3037/workspace)
  share one entrance. It displays the selected Agency or an empty Workspace.
- [Overview](http://127.0.0.1:3037/workspace/overview) uses the shared Workspace page.
- [Account](http://127.0.0.1:3037/account) handles sign-in.

## Ownership and checks

The [App](nuxt.config.ts) extends [Agency](../../../packages/extensions/fireux-agencies/README.md)
and [Workspace](../../../packages/extensions/fireux-workspace/README.md) in that order.
Workspace inherits [Core](../../../packages/core/fireux-core/README.md).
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
