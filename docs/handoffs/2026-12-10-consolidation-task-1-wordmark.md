# FireUX consolidation — Task 1: Wordmark hydration

Date: 2026-12-10
Status: Developer-agreed task for interactive Main Codex. Implementation and verification pending.

## Objective

Prioritise clean, working production pipelines over maintaining tests for retired architecture. Preserve the approved Item, Menu and Service experiences.

## Agreed scope

1. Delete `tools/ide/digital-menu-kitchen.test.mjs`, which fails at startup because it imports the retired `requireOwnedKitchen` guard. Remove only obsolete script references to this test. Defer replacement automated tests until the relevant contracts are established. Do not alter production authorisation.
2. Repair `packages/core/fireux-core/entities/App/components/Wordmark.vue` in place. The audit identified inconsistent initial server/client markup (span versus img) as colour mode resolves. Make the initial render consistent using native Nuxt conventions. Preserve branding, assets, dimensions and light/dark behaviour. Fix the owner rather than adding workarounds to consuming components.
3. Verify real browser behaviour in Misebox and FireUX Platform on direct reload in both colour modes, including the Workspace sidebar and default header. Verify other existing Wordmark consumers where applicable. Run relevant existing checks and `git diff --check`.

## Boundaries

- Inspect the current local worktree and preserve pending Service work. Synchronise this documentation-only handoff safely under AGENTS.md; do not discard concurrent changes.
- No new testing infrastructure, broad refactor, feature work, data changes or deployment.
- Keep the intermittent AppUser 500 and separate identity hydration concerns open for later bounded work. Do not introduce speculative fixes.
- This is an interactive Codex task; the Walking Bridge's restricted worker does not permit the requested deletion or live browser verification. Publishing this Markdown does not trigger execution.

## Return

Report changed files, line additions/removals, actual verification results and remaining blockers. Stop after this slice for review.

Zero wombling.
