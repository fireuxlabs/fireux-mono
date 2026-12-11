# Alpha 6 — Remove development wombling

Date: 11 December 2026
From: G (GPT), following developer decisions
To: C (Codex)
Status: Developer-authorised handover for documentation correction and subsequent tooling investigation. Feature development remains parked.

Baseline: GitHub main `7b8ce3d74eb758d7ce65033a10f6df3b7e887c05`. Reconcile with the actual local working tree before editing. This handover supersedes the conflicting development instructions and emulator-based proposal in the [10 December functionality-first handover](2026-12-10-functionality-first-development-policy.md). It does not commission another architectural rebuild.

## 1. The problem

FireUX exists to build and ship usable applications. We are developing foundations, not maintaining a finished platform.

Codex is repeatedly encountering or introducing barriers to development through requirements to accommodate retired implementations, satisfy existing consumers before a pipeline is established, and anticipate future requirements. The repository audit demonstrates contradictory instructions; the degree to which local instructions, automated tooling or accumulated thread assumptions contribute remains to be investigated.

Do not resolve this by adding another layer of exceptions, compatibility code, test infrastructure or security architecture. Correct the existing instructions at their owners.

## 2. Developer-approved definitions

- **Historical wombling:** forcing current development to accommodate implementations deliberately removed or superseded to enable development.
- **Current (regular) wombling:** forcing development to satisfy existing consumers when the responsibility under development is improving the pipeline itself.
- **Future wombling:** forcing current development to satisfy requirements that do not yet need addressing, such as designing security for functionality that does not yet exist.

Zero wombling applies to documentation, development, verification, security architecture and tooling alike.

**Establish the pipeline → prove its functionality → align consumers → address additional requirements when they become relevant.**

Native first. Compose second. Extend only when necessary. Demonstrated need drives complexity. The objective is usable products, not completing a hypothetical platform before shipping.

## 3. Real reference experience

The immediate reference is the developer's existing Firebase identity, User profile, Misebox AppUser membership and La Tap Berne Kitchen/Workspace. Use the existing configured infrastructure and actual records for ordinary, authorised application use. Establish the intended working pipeline through that real experience.

Do not require an emulator, separate development dataset, demo Kitchen, seeded entities, parallel environment or test infrastructure merely to prove functionality. This is a reference experience, not a request to hard-code identity or Kitchen IDs into reusable architecture.

Preserve real data, credentials, existing access controls and account isolation. This handover does not authorise changes to deployed Rules, exposure of private records, destructive tests, direct live repairs, migrations or deployments. If an existing real access boundary prevents a proposed operation, identify the exact operation and constraint; do not invent infrastructure or broaden access to get around it. Keep working on independent in-scope responsibilities where possible. Obtain the developer's decision for changes that genuinely affect live access or data. The existing hosted Kitchen projection/Rules mismatch is an outstanding concrete issue, not permission to bypass it.

Distinguish immediate protections and correctness needed for the current operation from speculative future security, permissions, commercial gating, scaling and production hardening. Do not make unrelated release requirements prerequisites for pipeline development.

## 4. Phase 1 — Correct existing Markdown instructions

Documentation only. Read the actual local versions and the active instructions inherited by the relevant owners. Inspect for contradictions and replace superseded wording rather than appending parallel policies.

| File | Required correction |
| --- | --- |
| [Root AGENTS](../../AGENTS.md) | Establish the three definitions, pipeline-first sequence, real reference experience, bounded verification and distinction between development and maintenance/release. |
| [FireUX Canon](../concepts/fireux.md) | Ensure historical implementations and existing consumer contracts do not dictate a pipeline's replacement. Keep native composition and honest ownership. |
| [GPT context](../ai/gpt-context.md) | Align G and C on task scope, verification, handoffs and the distinction between immediate safeguards and future requirements. |
| [Firestore mutation context](../ai/firestore-mutations-context.md) | Remove mandatory disposable-data/emulator verification for ordinary authorised use; retain concrete live-data, credential, mutation, migration and release protections. |
| [Priorities](../roadmaps/fireux-priorities.md) | Correct the working sequence and definition of done so unrelated consumers and release requirements do not block a bounded pipeline checkpoint. Carry forward all outstanding work. |
| [IDE guidance](../../tools/ide/README.md) | Distinguish focused pipeline evidence from broader consumer integration and release evidence. Describe actual tooling accurately; do not claim tooling has changed. |
| [Workspace AGENTS](../../packages/extensions/fireux-workspace/AGENTS.md), [Kitchen AGENTS](../../packages/extensions/fireux-kitchens/AGENTS.md) and other applicable scoped instructions | Remove contradictions and retired prescriptions, including obsolete myKitchens references where superseded by the approved myWorkspaces contract. Distinguish approved direction from actual local implementation. |
| Active Task 4 and Task 5 handovers | Align the development/verification approach with the real reference experience and new definitions. Retain agreed functionality and sequencing. |

Specific evidence from the GitHub audit:

- Root AGENTS requires adaptation of affected consumers and preservation of retained workflows without clearly allowing a bounded pipeline checkpoint before wider alignment.
- The Canon similarly requires consumer updates within scope; clarify what the scope is when developing a pipeline.
- GPT context requires authorisation, account isolation, validation and data integrity "from the start"; clarify immediate requirements versus speculative architecture, without removing actual safeguards.
- Mutation context says to verify writes with disposable data; the earlier handover prescribes synthetic emulator data. Neither is a mandatory prerequisite for ordinary authorised operation of the real reference experience.
- Roadmap places consumer alignment in the working sequence and combines release and verification gates.
- Kitchen scoped AGENTS and Workspace concept still describe myKitchens/myProjects on the inspected remote checkpoint, despite the approved common myWorkspaces contract. Check local source and update active guidance accurately.
- IDE guidance describes broad Core consumer checks. These may be useful for integration, but should not automatically force repairs outside the current pipeline scope.

Review only relevant active guidance, not every historical Markdown file. Historical decision records can remain as evidence; mark a superseded active instruction clearly where necessary. Keep technical facts accurate and existing ownership intact. Do not modify runtime code, tests, scripts, Rules, infrastructure or data during this phase. Preserve unrelated local work and all eight pending Service paths.

## 5. Phase 2 — Investigate enforcement tooling

After documenting the corrected principles, inspect existing tooling read-only to establish what it actually enforces:

- Root package scripts, `tools/ide/check.mjs`, `tools/ide/unit.mjs`, the existing `pnpm gitsave` workflow, and applicable hooks/CI configuration.
- Which checks are mandatory, which are optional, what they run for a Core/pipeline change, and what causes them to stop.
- Whether a focused pipeline checkpoint can be verified and saved without repairing unrelated consumers; distinguish actual enforcement from agent habit.
- Any other applicable local instructions or thread assumptions that materially contribute to historical, current or future wombling.

Report concrete evidence, paths and proposed minimal corrections if needed. Do not modify enforcement tooling or disable checks in this handover. A separate developer decision will follow the investigation. Do not conceal failing checks or claim a broken consumer is working.

## 6. Preserve continuity

According to the 10 December checkpoint, subject to reconciliation with local evidence:

- Task 2.3: manual account lifecycle verification and intermittent AppUser HTTP 500 remain open.
- Task 2.4: completed; 30 memberships migrated and live acquisition verified, legacy fields retained.
- Task 3: completed and reportedly saved locally as `3506c727b`; confirm actual local status.
- [Task 4](../task-4-live-kitchen-data-pilot.md): remains open. Native live acquisition, shared reactive state, automatic persistence without a Save button, updates in a second session and listener cleanup still need proving. No custom streaming framework, polling or event bus.
- [Task 5](../task-5-workspace-manifestation.md): agreed and pending Task 4 review. Real private Workspace manifestation for anonymous users, independent parallel User/AppUser acquisition, normal membership and Entity models, peer Workspaces, no commercial feature gating today, registered-account public publishing.
- Hosted Kitchen raw-read/projection mismatch, production Rules/IAM review and other release concerns remain recorded for appropriate resolution.

Do not restart completed work, sweep consumers, migrate data or resume Tasks 4 and 5 as part of this handover.

## 7. Completion and fresh Codex thread

1. Report the instruction conflicts found, exact files corrected, and any unresolved conflicts. Verify documentation and links and inspect the diff.
2. Save/synchronise the documentation correction as a separate checkpoint where safe; preserve unrelated work. If saving would include unrelated changes, report the blocker instead.
3. Report the read-only enforcement investigation and any decisions still needed.
4. Stop for developer review. After any separately agreed tooling corrections are completed and saved, the developer can start a fresh Codex thread from the corrected repository instructions and current checkpoint.

The fresh thread is a context reset, not an architecture reset. It inherits the code, established decisions, open tasks and reference experience. Resume pipeline development only when the developer approves the next bounded task.

Functionality first. Zero wombling.
