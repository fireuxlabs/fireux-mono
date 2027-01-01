<!-- projects/fairtrace/fairtrace-app/README.md -->
# FairTrace

FairTrace is a native FireUX App for independent tracing and investigation
professionals. Each Workspace manages one Client. Use fictional data only.

## Launch

Run `pnpm dev:fairtrace` from the repository root. VS Code uses the same native
Nuxt command. The local App uses hosted Firebase. [Client Collection](app/pages/clients/index.vue)
and Detail suppress guest creation on direct visits and require
[configured read admission](../../../packages/core/fireux-core/README.md#collection-and-detail-reads).
Other pages can create an anonymous account.

- [Home](http://127.0.0.1:3037/) and [Workspace](http://127.0.0.1:3037/workspace)
  both render [ClientWorkspace](../../../packages/extensions/fireux-clients/entities/Client/components/Workspace/Index.vue).
  [Identity](http://127.0.0.1:3037/workspace/identity) supports first creation and editing.
- [Overview](http://127.0.0.1:3037/workspace/overview) uses the shared Workspace page.
- [Account](http://127.0.0.1:3037/account) handles sign-in.

## Ownership and checks

The [App](nuxt.config.ts) extends [Clients](../../../packages/extensions/fireux-clients/README.md)
and [Workspace](../../../packages/extensions/fireux-workspace/README.md) in that order.
The last layer, `fireux-fairtrace/nuxt`, inherits [Core](../../../packages/core/fireux-core/README.md).
The [ecosystem](../../../packages/ecosystem/fireux-fairtrace/README.md)
owns project `fairtrace-ecosystem`. The App reads its registered Web App ID
from `NUXT_FIREBASE_APP_ID` in its [Nuxt configuration](nuxt.config.ts).
Core uses Application Default Credentials for the named `fairtrace` database.
FairTrace is registered as a global App. Its active `apps/fairtrace-app`
record must match the configured `fairtrace` ecosystem. The Client route
uses type `client` and requests first creation on eligible Identity entry.

```sh
pnpm --dir projects/fairtrace/fairtrace-app exec nuxt typecheck
pnpm --dir projects/fairtrace/fairtrace-app build
```

Run the [isolated Client test](../../../tests/client.test.js) from the repository
root with `node --test tests/client.test.js`. It uses fictional data in memory.
