# Task 3 — Identity acquisition and consumer alignment

> Historical brief. The instructions and approvals below applied to the original task only. See the [Canon](concepts/fireux.md) for current conventions.

Status: agreed direction, 10 December 2026. Follow Task 2.4 (docs/task-2.4-appuser-workspace-consolidation.md) and its review; do not assume the remote checkpoint matches the local working tree.

## Agreed mechanics

- Auth establishes the UID. Once the eligible authenticated identity is ready, User and AppUser acquire independently in parallel.
- User and AppUser use the same acquisition mechanics. Differences are their endpoint/document location, model, identity key and necessary entity-specific validation.
- User lives at users/{uid}; AppUser lives at apps/{appId}/users/{uid}. The server derives the verified identity and configured App binding, not arbitrary client-supplied Firestore paths.
- Identity acquires automatically; domain entities acquire on demand. Workspace references do not trigger acquisition of all associated entities on sign-in.
- Entity composables expose data, status and error; consumers do not implement their own fetching. Clear user-specific data on sign-out/account changes and prevent stale responses from restoring it.

## Task

Compare the existing Auth, User and AppUser composables, endpoints, server readers and their consumers on the current local tree. Both identity composables on the reviewed GitHub checkpoint already use Nuxt useFetch and the shared authenticated Firebase fetch, but repeat nearly identical acquisition configuration and identity filtering.

Consolidate genuinely duplicated mechanics using existing Nuxt/Firebase capabilities first. Keep separate typed entity contracts and legitimate AppUser binding validation. Preserve request deduplication, correct UID/App-scoped keys, independent acquisition, missing-record and error semantics, safe projections and existing security checks. Do not introduce a generic API accepting arbitrary document paths, a new state framework, aliases or speculative abstractions. If native shared mechanics are already sufficient, prefer direct aligned use over another wrapper.

Align Auth, User and AppUser consumers with their established contracts, removing legacy consumer-owned acquisition where redundant. Keep domain entity changes out of scope except what Task 2.4 already requires.

## Component and composable convention — walking-mode agreement

Components describe the UX and should have small, readable script sections. Entity composables own data acquisition, shared state and entity operations. A feature or parent composable can coordinate a page or component family; child components may consume that existing state/actions or receive them through props. Add dedicated Detail or creation composables only when their independent responsibility justifies it. Split by responsibility, not component count or arbitrary line limits. Keep entity mechanics within the entity family and Workspace orchestration within the Workspace.

The inspected GitHub checkpoint has thin Auth Detail, User Detail and AppUser Detail scripts but those consumers expect older contracts than the current composables expose. User Create also contains form state, validation and submission logic (a candidate for extraction, not a mandatory new file). Recheck the actual local versions. Align the Core consumers with the current intended contracts, preserve working sign-in/out, explicit profile creation, consent and AppUser join behaviour, and extract substantial logic where it makes the ownership clearer. Do not restore obsolete contracts simply to satisfy stale consumers. Do not sweep unrelated components.

## Verification and constraints

Verify sign-in, reload, sign-out, account switching, missing records, errors, deduplication and absence of stale identity data. Verify automatic acquisition is actually triggered once per eligible identity and that multiple consumers share the result. Check Misebox, Platform and FireUX Blank. Distinguish manual checks from automated checks; Task 2.3 remains outstanding until verified. Keep the intermittent AppUser 500 open pending evidence. Preserve all eight pending Service paths and unrelated local work. Apply first-line repository-relative path comments to touched source files where permitted.

Report shared versus entity-specific mechanics, files changed or removed and verification results. Stop for review before Kitchen family consolidation.

Zero wombling.
