# Task 2.4 — AppUser and Workspace consolidation

> Historical brief. The instructions and approvals below applied to the original task only. See the [Canon](concepts/fireux.md) for current conventions.

**Status:** Agreed architectural direction, 10 December 2026. Implementation pending. This handover supersedes the previous proposal to retain application-specific AppUser routes.

## Agreed architecture

There is one AppUser membership document per user per app, at `apps/{appId}/users/{uid}`.

Core owns the AppUser model and shared acquisition, creation and validation mechanics. Applications own their domain entities: Misebox owns Kitchens; FireUX Platform owns Projects.

Not every app uses Workspaces, and not every AppUser manages one. A Workspace relationship is represented by the common Core AppUser field `myWorkspaces`. It defaults to an empty array, including for apps without Workspaces.

Each reference contains only a stable entity type and its ID. Illustrative shape:

```ts
myWorkspaces: { type: string; id: string }[]
```

For example, a Kitchen reference has type `kitchen` and a Project reference has type `project`. A single app can hold references of multiple types without changing the AppUser model. Keep application-specific entity acquisition and presentation in the relevant entity families. Do not introduce a generic Workspace entity, resolver, registry or new storage collection for this change.

## Workspace selection — walking-mode agreement

AppUser holds lightweight type-and-ID references only. Do not duplicate entity names or logos into AppUser. Keep one primary Workspace reference rather than a primary flag on every array entry; it must refer to an available Workspace, and users with no Workspaces have no primary selection. Reuse existing selection mechanics where sufficient; the exact persisted field name and missing-primary fallback are implementation details to report, not reasons to introduce another subsystem.

When entering the Workspace experience, acquire the primary (or currently selected) Workspace Detail. Other available Workspaces need only selector summaries (ID, display name and optional logo), not full Detail acquisition or their related entities. Switching the active Workspace releases its previous Detail acquisition when no other consumer needs it. Individual pages may acquire additional entities on demand. Cross-Workspace comparisons are future scope, not a task for today.

Keep this as the selection contract; demonstrate the live acquisition behaviour in Task 4 rather than expanding Task 2.4 into a full Workspace rewrite.

## Codex task

- Consolidate `myKitchens` and `myProjects` into Core-owned `myWorkspaces`, using the existing single AppUser document.
- Use the same inherited Core Detail and Create routes in Misebox, Platform and FireUX Blank. Remove the four application-specific AppUser route overrides and two field modules where they are now redundant. Do not restore `#app-user-fields` or its TypeScript path overrides.
- Align existing consumers and writers of Workspace references, including Kitchen and Project acquisition, with the new field. Preserve existing behaviour and associations; inspect existing stored records and report the minimal safe migration required rather than silently dropping references or writing to live Firestore.
- Validate the common reference shape in Core and validate new membership data before committing the creation transaction. Preserve the existing authentication, App binding, membership, authorisation and safe response boundaries. The list is not by itself a grant of permissions.
- Remove only redundant machinery made unnecessary by this consolidation. Keep one common model, one shared acquisition operation and one shared creation operation.

## Scope and verification

No new permissions system, speculative abstractions or additional infrastructure. Preserve existing security checks. Keep the eight pending Service paths unchanged. Keep Task 2.3 separate; its manual account lifecycle verification remains outstanding unless subsequently verified. The intermittent AppUser 500 remains open pending evidence.

Apply the repository-relative first-line path comment rule to source files touched, where permitted. Verify the common model, inherited routes, empty arrays, mixed reference types, existing Kitchen and Project consumers, membership creation/rejoin and server typechecks in Misebox, Platform and FireUX Blank. Avoid live writes during verification.

Report the resulting architecture, files changed or removed, any migration requirements, verification results and remaining blockers. Stop for review before Task 3. Do not assume the local working tree is identical to this GitHub checkpoint; preserve unrelated local changes.

Shared mechanics. Application-owned domain entities. Zero wombling.
