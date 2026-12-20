<!-- docs/task-5-workspace-manifestation.md -->
# Task 5 — Workspace manifestation

> Historical brief. The instructions and approvals below applied to the original task only. See the [Canon](concepts/fireux.md) for current conventions.

Status: developer-authorised Misebox slice under the
[Alpha 6 handover](handoffs/2026-12-11-alpha-6-zero-wombling.md).

## Current slice

At Workspace entry, use the successfully acquired AppUser. If
`myWorkspaces` is non-empty, acquire its first Kitchen through
`useKitchen()`. If it is empty, call the Kitchen-owned creation operation and
refresh AppUser so the new reference follows the same acquisition path.

The trusted operation checks the existing Misebox membership and creates the
initial Kitchen and its AppUser reference in one transaction. A repeat request
with a populated array performs no write. An existing Kitchen at the proposed
ID is preserved. Identity creation and anonymous eligibility are outside this
slice.

## Live development verification

On 12 December 2026, Firefox Developer Edition verified both entry paths
against the running Misebox development app at checkpoint `9953fc186`.

- **Returning account:** `http://localhost:3001/workspace` acquired La Tap
  Berne. A temporary name edit survived reload. The original name was restored
  and also survived reload.
- **First visit:** an isolated private window at
  `http://127.0.0.1:3001/workspace` signed in anonymously, created the AppUser
  and private Kitchen through the normal application flow, and displayed the
  new Guest Workspace. Reload acquired the same Workspace.

This verifies application behaviour on the development target. Firestore Rules
deployment and production access verification remain separate.

## Earlier manifestation direction

The remainder records the earlier product direction for future scope.

## Agreed experience

Manifestation, not compulsory onboarding. A visitor entering a Workspace-enabled App's Workspace experience can operate a real private Workspace without registering. Anonymous and registered users use the same entity models, persistence, live acquisition and editing mechanics. No temporary entity model, special temporary ID scheme, temporary flags, cleanup jobs or forced registration flow. Public directories and publishing remain unavailable to anonymous operators; enforce this at the trusted data access boundary, not just the visibility control.

## Identity checkpoint

Restore or establish Firebase Auth (anonymous when no existing identity is available). Once the verified UID is available, acquire User and AppUser independently in parallel. A missing User profile is normal and does not block private operation. If AppUser is absent, manifest a normal free membership for that verified UID and configured App, including empty myWorkspaces and no primary reference. Existing membership must be preserved. Do not fabricate a User profile or consent. This changes the earlier restriction against anonymous AppUser creation and its prerequisite User document for the agreed private Workspace path only. Review downstream assumptions before enabling it; preserve App binding, identity verification and existing security boundaries elsewhere.

## Workspace checkpoint

- At Workspace entry, the Workspace composable checks once identity and AppUser acquisition have succeeded. A mounted/reactive readiness check is appropriate; do not wait for unmount or equate missing/loading/error state with an empty array.
- If myWorkspaces is non-empty, follow the existing primary/active Workspace acquisition path; do not create another entity or perform additional manifestation writes.
- If it is genuinely empty, automatically manifest one default private entity of the App's supported Workspace type, using the verified Firebase UID as the initial entity document ID. Keep the entity in its existing entity family and normal collection, not a generic Workspace collection. Default display name: My Workspace followed by the first five characters of the UID. Use the existing default logo convention. Keep the initial entity minimal while satisfying required model and authority fields.
- Use a trusted server-side create-if-absent operation. A deterministic document reference may be used with a transaction; do not blindly set/overwrite an existing document. Validate ownership, App scope and entity type, including any existing record at that ID. Create or safely recover the entity and its authorised relationship, add the type/ID reference to myWorkspaces and set it primary consistently, with idempotence under reload, retry and simultaneous tabs. Never adopt an unrelated entity based solely on its ID.
- Acquire the new entity through the ordinary entity composable and make it available as the active Workspace. No additional acquisition of related entities until needed. The creation check belongs in Workspace orchestration; the entity family owns its normal creation operation. No new component-owned data mechanics.

The UID is only the default first entity ID in its appropriate scope, not a general constraint on additional Workspace IDs or an authorisation credential. If the existing entity namespace cannot safely support this ID across Apps, report the collision/scope issue for review instead of broadening access or inventing a new scheme.

## Workspace membership and capability equality — agreed 10 December 2026

- All Workspaces are peers. A Workspace acquired through manifestation or an accepted invitation uses the same myWorkspaces reference mechanism, selection, acquisition and operating mechanics. Do not create a separate shared-Workspace acquisition system.
- Authorised Workspace members operate as peers for ordinary capabilities today. Owner, manager and operator roles may describe responsibilities in future, but do not introduce role-based capability tiers or disempowered membership in this task. Preserve ownership, invitation acceptance, membership validation, private access and existing trusted security boundaries. Peer equality does not confer access to unrelated Workspaces or imply peer-to-peer networking.
- No feature gating today: no subscription-based restrictions, capability quotas, entitlement checks or central gating framework. The existing default membership value, if required by the model, does not gate ordinary Workspace operation. The agreed registered-account requirement for public publishing remains an exception.
- Keep the generic Workspace composable and entity-specific Workspace composables free of commercial restrictions. Future feature gating belongs within the individual capability (for example Suppliers, Menus or Items), with enforcement at the trusted operation boundary when actually implemented. Potential anonymous or subscription limits are review comments only; no numerical limits or subscription tiers have been agreed.
- Prove the full manifestation, acquisition and ordinary operating pipeline first. Use the existing invitation mechanics where available; this clarification does not commission a new invitation or role-management system.

## Scope and review

Returning anonymous visitors ordinarily retain access while Firebase browser authentication persistence survives. Linking a new permanent credential to the anonymous account can retain the UID; a credential already associated with another account is a distinct case, not an automatic merge. Do not implement merge, recovery, deletion cascades, abandoned-record tracking, temporary markers or cleanup scheduling today. Record these, abuse/cost exposure and long-term anonymous permission feasibility for future review. No compulsory warning modal. Public publication requires a non-anonymous account and existing authorisation checks.

Verify with the ordinary authorised Misebox experience on a target approved for the exact manifestation operation. Use the existing account and La Tap Berne to verify the returning-member path. Once first-visit creation is in the approved scope for that target, verify: first visit, successful parallel identity acquisition with missing User, empty membership, exactly one private entity and reference, reload/return, existing non-empty membership, simultaneous tabs, failed acquisition, no overwrite, no cross-user or cross-App access, and denial of anonymous publishing. Keep all eight pending Service paths unchanged, preserve earlier tasks and unrelated local work, and apply repository-relative first-line comments to touched source files where permitted. Preserve existing live access controls and report the exact operation if current access blocks it. Release verification is separate.

Stop for review after the initial working manifestation path. Zero wombling.
