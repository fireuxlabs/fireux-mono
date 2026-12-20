# Bären Native deferred consumer register

Tenant work is deferred until the Misebox Kitchen and FireUX Project Workspaces
are established and Daniel approves resuming it. [Nuxt](nuxt.config.ts) serves
the [unavailable page](preview/pages/index.vue) at `/`, `/kitchens` and
`/workspace`. No Firebase binding or business API is mounted. Run
`pnpm --filter baeren-ringgenberg-native dev` on `127.0.0.1:3027`.
CI still prepares, typechecks and builds this preview. Those checks cover
the placeholder only. The historical parent site has a separate release path.

| Preserved consumer | Previous responsibility | Required before restoration |
| --- | --- | --- |
| [Firebase config](firebase.config.ts) and native layers | Bind App `baeren-ringgenberg` to Misebox | Verify the Firebase target, App admission and approved staff access |
| [Home](app/pages/index.vue) | Google sign-in and Kitchen directory entry | Verify account restoration, switching and denial without membership |
| [Directory](app/pages/kitchens/index.vue) | List authorised Kitchens without creation | Prove the result cannot exceed the approved venue and membership scope |
| [Detail](app/pages/kitchens/%5Bid%5D.vue) | Acquire an explicit Kitchen without provisioning | Reject other IDs and unauthorised requests on the server, including direct API calls |
| [Workspace layout](app/components/WorkspaceLayout.vue) | Directory navigation and Account link | Verify navigation, reload and account isolation with the restored pages |

The [former wiring](https://github.com/fireuxlabs/fireux-mono/blob/40f272441e5abed35c7652bd7762c402113166d2/projects/misebox/baeren-ringgenberg/native/nuxt.config.ts)
restricted reads to Kitchen `ChIJE-GP3-Kjj0cRzAv0WviwcsY` and required the
verified user's matching Misebox AppUser reference. The active Kitchen layer
requires the `misebox-app` identity. The former deployment settings no longer
restrict reads to a venue. Restoring the old config alone cannot enable access.
Reverify the full consumer in CI before reopening it. Public Menu and venue
parity and the historical builder's retired Core import remain separate work.
