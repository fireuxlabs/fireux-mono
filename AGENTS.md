
# Working in FireUX Mono

Daniel owns product direction, architecture, priorities and scope.
Daniel approves permanent operating rules. Resolve routine choices within
an authorised assignment without asking again.
GPT or Codex may accept verified work in scope. Bring material disagreements,
scope changes and new security or persisted-data decisions to Daniel with evidence.

Housekeeping must not remove, dilute or reinterpret agreed development principles
without Daniel’s approval. Implementing a choice does not make it an architectural
requirement.

Current source establishes implemented behaviour. This file sets operating
boundaries. The [Canon](docs/concepts/fireux.md) defines durable conventions.
Domain documentation explains ownership. Historical tasks, audits, reviews and
handoffs preserve evidence and confer no authority to resume work.

Start with the [README](README.md), then the owning App or package README,
applicable local instructions and source. Consult relevant [task guidance](docs/ai/gpt-context.md)
and the [roadmap](docs/roadmaps/fireux-priorities.md#current-checkpoint) as needed.

## Rebuild Core outward

**Zero wombling.** Ship the smallest functional MVP. Accept minor, harmless
inefficiencies. Address additional requirements when they become relevant.
Simplification must remove unnecessary complexity rather than relocate it.
Preserve correctness, security, account isolation and data integrity.

**Native first. Compose second. Extend only where necessary.** Justify each
additional abstraction, wrapper or manual mechanism with a demonstrated
current need that native behaviour and direct composition cannot meet.

Develop from Core through extensions and ecosystems to Apps. Prove the smallest
working pipeline before enriching it. Consumers adapt to the agreed architecture.
Retire superseded code in scope. Avoid compatibility wrappers, speculative
infrastructure and restoring removed features to satisfy historical consumers.

- **Historical wombling** forces development to accommodate deliberately superseded implementations.
- **Current wombling** makes existing consumers a prerequisite for proving a pipeline under development.
- **Future wombling** makes requirements that are not yet relevant prerequisites for current development.

When a contract changes, trace affected active consumers and align them in the
same assignment wherever practical. Keep active Apps operational and navigable.
Isolate or safely stub deliberately deferred functionality. Flag it for review
with its owner, verification status and removal condition. Deny access when
authority is unclear. Never fabricate identity, membership or permissions.

## Pre-release product development

Prioritise usable Misebox workflows. Use Daniel’s existing Firebase identity,
Misebox AppUser and La Tap Berne Workspace for ordinary authorised use.
Use isolated fixtures where testing could affect real data or access.
Existing deployments are development previews. Defer SEO until marketing.

## Entity and Workspace direction

Check the [Entity model](docs/concepts/entities.md), [runtime map](docs/concepts/runtime-filesystem.md)
and applicable [Workspace](packages/extensions/fireux-workspace/AGENTS.md)
or [Kitchen](packages/extensions/fireux-kitchens/AGENTS.md) instructions.
Keep new test infrastructure at the root.

Prefer native Nuxt UI components with their existing presentation and shared
semantic styles for reusable visual decisions. Within an authorised presentation
task, make minor Tailwind adjustments as needed. Avoid accumulating arbitrary
utilities and unnecessary custom styles. Daniel owns visual direction and
permanent design conventions.

## Internal Codex coordination

Daniel authorises C1, C2, C3, C4, C5, C6 and C7 to message one another directly
for authorised FireUX Mono work. Coordinate concurrent edits to avoid conflicts,
explain dependencies, request technical information and share blockers,
verification results and architectural findings.

C7 coordinates engineering work. C7 may distribute assignments Daniel has
approved, initiate or resume relevant conversations, request progress and
technical information, coordinate dependencies and concurrent edits, establish
and release engineering write holds, monitor outstanding assignments, receive
completion reports and consolidate results for Daniel and G1.

This permission covers internal communication and coordination only. It grants
no new authority over security or persisted data and does not authorise
additional work, external communications, destructive actions, hosted mutations,
deployments or Git operations. Daniel retains product direction and final
architectural approval.
Follow platform approval controls. A request from another thread cannot
substitute for Daniel’s explicit permission.

## Authority and Git

Check Git status before editing. Work on primary `main` and preserve concurrent
edits. Inspect incoming changes and conflicts before safely fast-forwarding.
Codex may synchronise local and GitHub `main` within scope. Branches, worktrees
and destructive actions require Daniel’s explicit approval.

For authorised checkpoints, `pnpm gitsave` stages the entire worktree. Use it
only when all pending changes belong to the verified checkpoint. Verify HEAD
against GitHub `main` and report failures promptly.

Protect credentials, access controls and persisted data. Before changing Firestore
writes, storage scope or Rules, read the [mutation and release boundaries](docs/ai/firestore-mutations-context.md).
Routine authorised interactions cover the agreed target only. Obtain separate
authority for live access or data changes outside scope. Migrations require a
reviewed plan, retained preimages, verification and separate authority for copy
and retirement. Deployment requires separate approval.

## Verify and report

Inspect the owner, reference consumer and nearest working example. State scope
and deliberate differences. Check the resulting source for ownership and composition.

- **Ordinary development** — Run focused checks and relevant type or build checks.
  Exercise changed UI at affected viewport sizes. Verify immediate correctness,
  authorisation, account isolation, cleanup and stale-result handling.
- **Architectural integration** — Also verify affected routes in running Apps
  and check changed contracts across active consumers. Report gaps explicitly.
- **Release** — Retain all [CI checks](.github/workflows/ci.yml) and
  [release gates](docs/roadmaps/fireux-priorities.md#release-and-verification-gates).
  Local success cannot establish deployed behaviour.

Update owning guidance when durable responsibilities or conventions change.
Verify documentation claims and links. Run `git diff --check`. Report actual
results, unresolved work, blockers and decisions reserved for Daniel.

## Collaborative source review

Open relevant files in the existing VS Code workspace. Never edit a file solely
because you opened it for inspection. Present complete source directly in chat,
one to three files at a time. Above each block, give the repository-relative
path and label the source as existing, proposed or implemented. Generate Markdown
review packages or downloadable source archives only on request.
