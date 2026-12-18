# Working in FireUX Mono

Start with the [root README](README.md), then read the owning App or package
README, applicable local instructions and source. Consult the relevant
[task guidance](docs/ai/gpt-context.md), [working sequence](docs/roadmaps/fireux-priorities.md#working-sequence)
and [handoffs](docs/handoffs/).
The developer approves architecture, product direction, scope and permanent
operating policies. Within agreed scope, GPT (G) or Codex (C) may approve
completed implementation based on satisfactory verification. Escalate
meaningful architectural disagreements and scope changes to the developer
with concrete evidence. A parked handoff records direction. New implementation
scope starts with developer authorization.

## Rebuild Core outward

FireUX is a pre-release, web-first composition of Nuxt, Nuxt UI, Vue,
Firebase and VueFire. Core establishes shared contracts, extensions own domain
behavior, ecosystems organize capabilities, and Apps compose experiences.
Existing deployments are development previews. Historical code is evidence.
Preserve domain knowledge in Git and prioritize approved architecture and
current product needs.

**Native first. Compose second. Extend only where necessary.** Before adding
functionality, inspect what Nuxt, Nuxt UI, Firebase, VueFire and existing
FireUX code already provide. Every new file, abstraction or wrapper must own
a demonstrated responsibility that direct composition cannot fulfill. Establish
the intended ownership and composition, prove the working pipeline, then align
affected consumers and retire superseded code in the relevant slice. Keep
pass-through wiring only when it serves a current responsibility. Preserve
persisted data and existing access controls.

**Zero wombling.** Establish the pipeline, prove it, align consumers, and
address additional requirements when they become relevant. Migrate affected
data with approval.

**Consumer alignment during architectural changes.** Define the owner's
responsibilities independently. Trace affected consumers and align them
in the same change wherever practical. Keep active Apps navigable. If a
feature needs further work, isolate the failing import or invocation and
show an honest unavailable state. Deny access when authority cannot be
established. Never fabricate authentication, membership or permissions.
Record each temporary measure, its owner, verification status and removal
condition. Resolve it during alignment. Bring architectural questions and
requests for historical compatibility to the developer. Verify affected
routes in the running Apps before reporting a working transition.

- **Historical wombling** forces development to accommodate deliberately superseded implementations.
- **Current wombling** makes existing consumers a prerequisite for proving a pipeline under development.
- **Future wombling** makes requirements that are not yet relevant prerequisites for current development.

FireUX is pre-release. Retire obsolete contracts without compatibility
adapters. Build and verify the smallest working slice before adding the
next responsibility.

Use native Nuxt auto-imports for components and composables discovered by
the App or its layers. Use explicit imports when Nuxt does not discover the
dependency.

## Pre-release product development

The product goal is to ship usable Misebox workflows for its first customers.
Use the developer’s existing Firebase identity, User, Misebox AppUser and
La Tap Berne Workspace as the reference for ordinary authorised use. Choose
verification data according to the operation and its impact.
The [current checkpoint](docs/roadmaps/fireux-priorities.md#current-checkpoint)
records the active phase and its verification status.

- Build the smallest functional experience for demonstrated needs. Evolve
  internal models when real use justifies it. Defer speculative scaling,
  compatibility, financial modelling and future business requirements.
- Resolve routine, reversible choices within agreed scope. Escalate material
  changes to architecture, product direction, security or persisted data.
- Verify the reference pipeline and immediate correctness and access boundaries.
  Report wider consumer, integration and release findings separately. Preserve
  credentials, existing access controls and persisted data.

## Entity and Workspace direction

- Follow the [Canon](docs/concepts/fireux.md#native-source-conventions),
  [Entity classification](docs/concepts/entities.md) and
  [runtime ownership map](docs/concepts/runtime-filesystem.md). Check the
  [alignment sequence](docs/roadmaps/fireux-priorities.md#working-sequence)
  before treating a current implementation as the target convention.
- Follow the scoped [Workspace](packages/extensions/fireux-workspace/AGENTS.md)
  and [Kitchen](packages/extensions/fireux-kitchens/AGENTS.md) instructions.
- Keep pages declarative and let named layouts frame the experience with one
  content slot. Use Nuxt UI defaults and shared semantic styles. Get explicit
  approval for each exact authored Tailwind adjustment, including utilities,
  generated strings, `ui` overrides, styles and `@apply`.
- Keep new testing infrastructure at the monorepo root. Defer SEO until
  marketing. Keep technical conventions with their owning documentation.

## Authority and Git

- Check Git status before editing. Work on `main` in the primary worktree and
  preserve concurrent edits. Codex may synchronize local and GitHub `main`
  within agreed scope. Inspect incoming changes, check for conflicts and
  fast-forward when safe.
- Codex may save verified, in-scope work with `pnpm gitsave`. The command
  stages the entire worktree, so check that all pending changes belong in the
  checkpoint. Verify local HEAD against GitHub `main` and report failures
  promptly. Branches, worktrees and destructive actions require explicit
  developer authorization.
- Protect credentials, persisted data and access boundaries. Before changing
  Firestore writes, storage scope or Rules, read the
  [mutation and release boundaries](docs/ai/firestore-mutations-context.md).
  An approved task covers routine authorised application interactions on its
  agreed target. Changes to live access or data outside that scope require
  separate authority. Data migrations
  require a reviewed plan, retained preimages, verification and separate
  authority for copy and retirement. Deployment requires separate approval.

## Verify and report

Before implementation, inspect the owner, the reference consumer and nearest
working example. State the intended scope and deliberate differences. Inspect the
resulting source for ownership and composition. Verify affected behavior with
focused tests and type or build checks as appropriate.
For UI changes, exercise the real interaction at affected viewport sizes.
Preserve authorization, account isolation, cleanup and stale-result safeguards.
Verify documentation claims and links, and run `git diff --check`. Report
actual results, incomplete scope and genuine blockers.

For IDE source review, put each opened file's repository-relative path on line
one using its comment syntax. Preserve required headers and formats that
cannot accept comments. In working mode, carry forward outstanding actions
and distinguish Codex work from developer-only decisions.
