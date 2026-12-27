<!-- projects/fairtrace/fairtrace-app/README.md -->
# FairTrace

FairTrace is a native FireUX App for independent tracing and investigation
professionals. Each Workspace manages one Client. Use fictional data only.

## Launch

Run `pnpm dev:fairtrace` from the repository root. VS Code uses the same native
Nuxt command. The local App uses hosted Firebase. Opening any page can
create a real anonymous account. Workspace entry never creates an AppUser or Client.

- [Home](http://127.0.0.1:3037/) and [Workspace](http://127.0.0.1:3037/workspace)
  share one entrance. An eligible operator with no Workspace references can
  choose **Create Client**. The selected Client's name and description can
  be edited in Detail.
- [Overview](http://127.0.0.1:3037/workspace/overview) uses the shared Workspace page.
- [Account](http://127.0.0.1:3037/account) handles sign-in.

## Ownership and checks

The [App](nuxt.config.ts) extends [Clients](../../../packages/extensions/fireux-clients/README.md)
and [Workspace](../../../packages/extensions/fireux-workspace/README.md) in that order.
The last layer, `fireux-fairtrace/nuxt`, inherits [Core](../../../packages/core/fireux-core/README.md).
The [ecosystem](../../../packages/ecosystem/fireux-fairtrace/README.md)
owns project `fairtrace-ecosystem`. The App reads its registered Web App ID
from `NUXT_FIREBASE_APP_ID` in its [Firebase configuration](firebase.config.ts).
Core uses Application Default Credentials for the named `fairtrace` database.
FairTrace is registered as a global App. Its active `apps/fairtrace-app`
record must match the configured `fairtrace` ecosystem. The server binding
uses type `client` and permits explicit first creation.

```sh
pnpm --dir projects/fairtrace/fairtrace-app exec nuxt typecheck
pnpm --dir projects/fairtrace/fairtrace-app build
```

Run the [isolated Client test](../../../tests/client.test.js) from the repository
root with `node --test tests/client.test.js`. It uses fictional data in memory.
