# Task 4 — Live Kitchen data pilot

Status: agreed direction, 10 December 2026. Queue after Task 2.4 and Task 3 review; do not disturb unfinished identity work.

## Agreed principle

Live data is a fundamental FireUX requirement. Acquire an entity when needed, share its reactive state between consumers, and reflect persisted changes automatically, including changes made on another connected device. Identity still acquires automatically.

## First working example

Use one existing authorised test/demo Kitchen in Misebox. Prove that editing its display name through the existing editor updates every active consumer of that Kitchen and another connected browser session without manual refresh.

Inspect the current Kitchen entity composables, update operation and Firebase integration. Prefer native Firestore snapshot listeners (onSnapshot) and Vue/Nuxt reactivity where compatible with existing access boundaries. The entity composable owns acquisition and exposes shared reactive data; components consume it and invoke entity update operations. Keep the existing server write path where appropriate. Do not introduce a custom event bus, polling system, generic subscription framework or new state library.

Use a shared live acquisition for the same entity and scope, rather than a separate listener per component. Stop listening when no longer needed or when identity/target changes. Preserve existing loading/error behaviour and prevent stale updates. Retain existing security protections and safe data projections; no permissions redesign or broadening access. If native client listening is blocked by existing rules or would expose fields previously withheld by the server, report the blocker rather than bypassing it.

## Walking-mode clarification: automatic updates and acquisition

There is no Save button for editing existing entity fields. Changes persist automatically as the user types, including deletions; do not add a manual save or require blur/submit to persist. Local reactive feedback should be immediate and persisted changes should reach other connected consumers automatically. A small debounce may be used if needed to avoid excessive writes, provided the experience remains live, the latest valid value is persisted, and switching away does not silently lose an outstanding update. Preserve existing validation and surface write failures.

The initial pilot uses the active Kitchen, not every Kitchen in AppUser.myWorkspaces. Reuse existing active Detail data wherever sufficient. Other Workspace selector entries need only ID/name/optional logo; reuse existing lightweight projections where available. Do not create a new summary collection or duplicate metadata in AppUser for this pilot. A direct Detail entry must still acquire its own entity when no suitable data is present. Collection and Detail may have different data needs but must reflect the same persisted changes. Additional page-specific acquisition remains on demand; cross-Workspace comparison features are deferred.

## Acceptance

- Initial Kitchen data loads.
- Typing and deleting characters in the display name automatically persists the latest valid value and updates all active consumers without a Save button or manual refresh.
- A second authorised browser session displaying the same Kitchen receives the persisted change without manual refresh.
- Changing Kitchen or signing out does not leave stale data or listeners.
- Existing Kitchen operations remain functional.

Use test/emulator data or a designated test Kitchen; do not alter production records for verification. Keep all eight pending Service paths unchanged. Preserve Task 2.3 and Task 2.4 work, existing diagnostics and unrelated local changes. Apply repository-relative first-line comments to touched source files where permitted.

Report files changed, actual test results and blockers. Stop for review before extending live acquisition to other entities. Do not claim cross-device verification if only local reactivity was tested.

Zero wombling.
