# FireUX consolidation — Task 2: Shared identity acquisition incident

Date: 2026-12-10
Status: Developer-agreed investigation and bounded repair; implementation and verification pending.

## Objective

Establish why the AppUser read intermittently returned HTTP 500 during Misebox Menu and Service verification. Compare User and AppUser acquisition under identical conditions and restore reliable acquisition of the selected Kitchen. This is a specific runtime issue, not another Core reset or a wider identity redesign.

## Evidence and scope

The audit recorded an Auth UID present before the selected Kitchen ID resolved. The AppUser request failed and subsequently recovered. Neither a faulty User record nor a faulty AppUser record, nor the precise failing layer, has been established.

### Confirmed source observations

- `provideWorkspace()` composes Auth, User and AppUser. User and AppUser independently acquire their data from the authenticated UID; AppUser additionally requires the configured app ID. Neither read needs to wait for the other.
- Both use the same `$firebaseFetch`, `requireFirebaseUser()`, Firebase Admin initialisation and `useFirestoreServer()` mechanism.
- User reads `users/{uid}`. AppUser reads the App and `apps/{appId}/users/{uid}` together using `db.getAll`, validates the App binding and projects membership and app-specific fields.
- Missing membership deliberately returns HTTP 404; invalid authentication returns 401; unexpected token verification failures handled by the verifier return 503. Invalid stored membership returns 409. The observed 500 is not evidence of a missing membership.
- An unhandled server-side exception during Firebase Admin initialisation, Firestore acquisition or the AppUser-specific read/projection is a working hypothesis, not an established cause. User success at the exact time of the incident has not been established.

### Investigation

Trace the existing path through:
- `packages/core/fireux-core/entities/User/composables/useUser.ts` and `server/api/user/detail.get.ts` and `entities/User/server/read.ts` within Core — compare against the AppUser path.
- `packages/core/fireux-core/server/utils/require-firebase-user.ts`, `server/utils/firebase-admin.ts` and `server/utils/useFirestoreServer.ts` within Core — shared verification, initialisation and database selection.
- `packages/core/fireux-core/app/plugins/firebase.client.ts` — authenticated fetch and token readiness.
- `packages/core/fireux-core/server/api/app-user/detail.get.ts` — request authentication, app resolution and actual server exception.
- `packages/core/fireux-core/entities/AppUser/server/read.ts` — scoped membership acquisition and database selection.
- `packages/core/fireux-core/entities/AppUser/composables/useAppUser.ts` — request scope and acquisition state.

Compare both endpoints during the same signed-in session, cold startup and direct reload. Correlate their actual HTTP status and server exception with Auth readiness, app and database resolution, and the read/projection stage. If both fail, investigate shared dependencies; if User succeeds while AppUser fails, prioritise AppUser-specific operations without ruling out a transient shared failure. Preserve the current parallel acquisition pattern unless evidence demonstrates a sequencing problem. The mechanics should remain consistent and reuse the existing shared infrastructure; do not invent another abstraction merely because two readers are similar.

Use `useWorkspace()` and `useKitchenWorkspace()` as downstream verification consumers. Distinguish authentication failure, missing membership, and unexpected read failure. Capture the real exception without logging tokens, credentials or personal data. Reproduce before modifying code; fix only the demonstrated cause at its owner. If it cannot be reproduced or attributed, report that honestly and do not introduce speculative changes.

## Verification and boundaries

After Task 1, verify real sign-in, direct reloads and navigation through Misebox Kitchen, Items, Menus and Services; verify FireUX Platform as a second shared-Core consumer. Preserve app/account isolation, authorisation, existing contracts and approved visuals. No retries or fallbacks to conceal the error, no general Core refactor, no new test infrastructure, no data migrations, rules changes or deployment. Defer stale account presentation consumers to their own slice.

Check the current worktree and preserve concurrent work. Report the confirmed cause (or remaining uncertainty), exact files changed and observed verification results. Do not declare Core globally complete from a single successful run.

Zero wombling.
