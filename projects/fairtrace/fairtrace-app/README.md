# FairTrace

FairTrace is a local FireUX App for independent tracing and investigation
agencies. Use fictional data only.

## Launch

From the repository root run `pnpm dev:fairtrace` with the Firebase CLI and
Java installed. The VS Code task and debug launch use the same command.
The [fixture](../../../tools/ide/fixtures/fairtrace/dev.sh) starts isolated
Auth and Firestore emulators, seeds only App admission, and starts Nuxt.
Stopping the process discards the accounts and documents.

- [Home](http://127.0.0.1:3037/) and [Workspace](http://127.0.0.1:3037/workspace)
  share one entrance with a fictional-data warning. Entry restores the Agency
  or automatically establishes **My Agency** for a new operator.
  Reload to reacquire Detail. The selected Agency sits above the account menu.
- [Overview](http://127.0.0.1:3037/workspace/overview) lists Workspace references.
- [Account](http://127.0.0.1:3037/account) uses Core Auth with the local emulator.
  Use a fictional test identity in the simulated provider popup.

## Ownership and checks

The [App](nuxt.config.ts) composes [Core](../../../packages/core/fireux-core/README.md),
[Agency](../../../packages/extensions/fireux-agencies/README.md) and
[Workspace](../../../packages/extensions/fireux-workspace/README.md).
The [ecosystem](../../../packages/ecosystem/fireux-fairtrace/README.md)
binds `demo-fireux-fairtrace` and database `fairtrace`.
The App connects Core Auth to loopback. Nitro requires the local Auth and
Firestore endpoints. The temporary wordmarks and favicon in `public/img/app/`
use original typesetting and a magnifier for this preview.

With the fixture running, use a second terminal at the repository root.

```sh
pnpm --dir projects/fairtrace/fairtrace-app exec nuxt typecheck
pnpm --dir projects/fairtrace/fairtrace-app build
node --test tests/agency.test.js
```

The test starts built Nitro on port 28897 and uses its own fictional accounts.
Verify desktop and mobile navigation, direct reload and account changes in a browser.
