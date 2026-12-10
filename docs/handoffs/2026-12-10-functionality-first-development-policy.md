# Handover — Functionality first: correct the development instructions

Date: 10 December 2026. Developer-approved documentation correction before further feature development. This is a documentation task, not a new security architecture or implementation task.

## Why this takes priority

Task 4 (live Kitchen data) stopped because the existing Kitchen API projection and hosted Firestore Rules do not establish the same read boundary. Codex correctly followed the explicit instruction in the Task 4 handover to report a blocker. GPT then initially approved additional server streaming infrastructure, before recognising that the intended exercise can be developed using native Firebase listeners and disposable emulator data. The developer rejects forward wombling on security and wants the working pipeline first.

The problem is not that security concerns are imaginary or should be ignored. The problem is that repository instructions conflate safe isolated development, hosted verification and production release, giving release concerns the power to stop development unnecessarily.

## Evidence from the GitHub documentation audit

- Root [AGENTS.md](../../AGENTS.md#pre-release-product-development): smallest functional experience and reversible choices, but unqualified escalation of material security changes and preservation of existing security.
- [GPT context](../ai/gpt-context.md#data-and-mutations): authorisation, account isolation, validation and data integrity "from the start"; deployed policy readback language needs explicit environment/scope.
- [FireUX Canon](../concepts/fireux.md): direct browser reads require an authorised Rules boundary and approval for the full stored document, without explicitly distinguishing synthetic emulator records from real data.
- [Task 4](../task-4-live-kitchen-data-pilot.md): explicitly says to report a blocker if client listening conflicts with existing rules or server projections, without a route to continue in isolation.
- [Mutation context](../ai/firestore-mutations-context.md): already permits disposable data on an authorised development target and distinguishes source tests, authored Rules, deployed Rules and stored data.
- [Priorities](../roadmaps/fireux-priorities.md#release-and-verification-gates): already treats production Rules and IAM as release requirements.

Audit covered the principal GitHub documents, not unpublished local changes. Inspect the current local governing and relevant scoped instructions before editing.

## Governing development principle

FireUX exists to build usable applications. Build the smallest working slice using native mechanics, compose second, extend only when necessary. Zero wombling applies equally to security architecture.

Development, hosted verification and production release are distinct activities. Future production security, permissions, commercial gating, scaling and compliance requirements must not obstruct safe isolated functional development. Record deferred release concerns and continue building against synthetic/disposable data in an isolated local emulator or equivalent approved environment. A release blocker is not automatically a development blocker.

Protect actual live data, credentials and deployments, and maintain existing live access controls. Do not relax deployed Rules, expose protected real records, make live writes without authority, or treat a development hostname as proof of isolation. A genuine immediate risk to real data or an inability to isolate a test is a reason to stop the affected activity, not an instruction to abandon independent safe development. Preserve straightforward existing safeguards and necessary correctness checks; do not invent a security framework to satisfy hypothetical requirements. An emulator success is evidence of functionality, not production security approval.

## Codex task — documentation only

1. Reconcile the handover with the local working tree and inspect the existing root and applicable scoped AGENTS, Canon, GPT context, mutation context, roadmap and active handovers for contradictory instructions. Do not sweep unrelated historical documentation.
2. Establish the governing principle in root AGENTS.md, preferably in the existing pre-release product development section. Clarify or replace conflicting wording in the existing owning documents, rather than adding parallel policy documents or duplicating the entire policy everywhere.
3. In particular amend Task 4's stop instruction: prove native Firebase live acquisition, automatic persistence and cross-session updates with isolated synthetic emulator data. Do not require hosted or production policy parity to run that pilot. No server streaming framework solely to accommodate a future release concern. Record the actual hosted Rules/projection mismatch as a separate concern requiring appropriate review before real-data use or release.
4. Check Task 5 and relevant scoped instructions for the same development/release ambiguity; retain agreed product behaviour (private manifestation, peer Workspace operation, no commercial gating today, registered-account public publishing). Do not design new permissions or subscriptions.
5. Verify the changed text and links, check the diff, report the precise old/new governing wording and any remaining conflicts. Save the documentation correction separately where safe, without staging unrelated changes. Stop for developer review before resuming Task 4.

No application code changes, no Rules changes, no deployment, no Firestore data writes. Preserve Task 2.3 changes and all eight pending Service paths. If a protected path contains conflicting wording, report it rather than modifying it without approval.

## Outstanding work remains outstanding

- Task 2.4 completed: 30 memberships migrated and live acquisition verified; legacy fields retained.
- Task 3 completed and saved locally as 3506c727b, per Codex report.
- Task 2.3 manual account lifecycle verification and intermittent AppUser 500 remain open.
- Task 4 not complete: native live acquisition, auto-persistence, second-session verification and listener cleanup still need proving.
- Task 5 follows the Task 4 review.
- Hosted Kitchen raw-read/authorised projection mismatch and production Rules review remain separate real-data/release concerns, not prerequisites for an isolated pilot.

Functionality first. No new security architecture. No additional feature work until the instructions are aligned. Zero wombling.
