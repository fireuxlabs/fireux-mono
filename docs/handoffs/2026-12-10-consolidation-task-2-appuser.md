# FireUX consolidation — Task 2: AppUser acquisition incident

Date: 2026-12-10
Status: Developer-agreed investigation and bounded repair; implementation and verification pending.

## Objective

Establish why the AppUser read intermittently returned HTTP 500 during Misebox Menu and Service verification. Restore reliable acquisition of the selected Kitchen. This is a specific runtime issue, not another Core reset or a wider identity redesign.

## Evidence and scope

The audit recorded an Auth UID present before the selected Kitchen ID resolved. The AppUser request failed and subsequently recovered. Neither a faulty User record nor a faulty AppUser record, nor the precise failing layer, has been established.

Trace the existing path through:
- `packages/core/fireux-core/app/plugins/firebase.client.ts` — authenticated fetch and token readiness.
- `packages/core/fireux-core/server/api/app-user/detail.get.ts` — request authentication, app resolution and actual server exception.
- `packages/core/fireux-core/entities/AppUser/server/read.ts` — scoped membership acquisition and database selection.
- `packages/core/fireux-core/entities/AppUser/composables/useAppUser.ts` — request scope and acquisition state.

Use `useWorkspace()` and `useKitchenWorkspace()` as downstream verification consumers. Distinguish authentication failure, missing membership, and unexpected read failure. Capture the real exception without logging tokens, credentials or personal data. Reproduce before modifying code; fix only the demonstrated cause at its owner. If it cannot be reproduced or attributed, report that honestly and do not introduce speculative changes.

## Verification and boundaries

After Task 1, verify real sign-in, direct reloads and navigation through Misebox Kitchen, Items, Menus and Services; verify FireUX Platform as a second shared-Core consumer. Preserve app/account isolation, authorisation, existing contracts and approved visuals. No retries or fallbacks to conceal the error, no general Core refactor, no new test infrastructure, no data migrations, rules changes or deployment. Defer stale account presentation consumers to their own slice.

Check the current worktree and preserve concurrent work. Report the confirmed cause (or remaining uncertainty), exact files changed and observed verification results. Do not declare Core globally complete from a single successful run.

Zero wombling.
