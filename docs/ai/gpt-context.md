# FireUX task guidance

Updated: 2026-12-05
Role: living context
Scope: repository-wide

[AGENTS.md](../../AGENTS.md) holds the operating requirements. Follow the
[README spine](../../README.md) to the owner and consult the sections below
when their subject applies.

## Native source placement

Use the [FireUX spine](../concepts/fireux.md#active-spine) and
[runtime ownership map](../concepts/runtime-filesystem.md). Core colocates
domain code in `entities/` while keeping native Nuxt and Nitro entry points.
Check the owning layer and the consuming App's generated Nuxt declarations
after changing discovery.
Use the owning Entity's lazy capability when it exposes Record operations,
as in the [Kitchen reference](../../packages/extensions/fireux-kitchens/README.md#native-kitchen-layer).
The runtime map links the current reference families and calls out ownership
decisions that are still open.

## UI implementation references

Use the owning App or package’s component and layout guidance. Core’s
[native layer and App component entry points](../../packages/core/fireux-core/README.md)
are documented at the package root.
For Workspace ownership, follow the [provider convention](../concepts/workspace.md#context-and-capabilities)
and [capability conventions](../concepts/workspace.md#capability-conventions).
For routes across App experiences, see the
[native page and layout convention](../concepts/workspace.md#app-experiences-and-page-structure).

During the native rebuild, establish the working Collection, Detail, Create
and Edit paths first. Use Nuxt UI defaults. Add loading, empty and error
presentation when the workflow needs it. Preserve the authorization, account
isolation, validation and data integrity required by each operation. Schedule
additional safeguards and release checks when they become relevant.

## Data and mutations

Identity, membership, subscription and resource access are separate facts.
Public projections omit protected data. Named server commands verify the
actor and exact target independently of client Firestore Security Rules.
Use the [Core Firestore foundation](../../packages/core/fireux-core/README.md#firestore-foundation)
for native SDK bindings and VueFire for authorized reactive acquisition.
Use the [mutation context](firestore-mutations-context.md) and the owning App's
release policy for Firestore work. Open development Rules apply only to their
approved scope. Stored data, authored Rules and deployed Rules require separate
evidence. Check deployed policy through authorized readback when verifying
a hosted access boundary or release.

## Working and verification rules

Use La Tap Berne for real-world Kitchen presentation, acquisition and
compatibility. Use isolated, purpose-specific fixtures or emulators for
mutation safety, authorisation, failures or reproducibility. Avoid repeating
equivalent checks across environments.

Use the [Entity operation vocabulary](../concepts/entities.md#entity-and-workspace-patterns)
and the [pre-release operating agreement](../../AGENTS.md) when aligning a consumer.
The owning source defines current behavior. Historical handovers supply evidence.
Verify the current responsibility and its immediate correctness and access
boundaries in the authorised reference experience. Record temporarily
unaligned consumers as outstanding work and report their verification and
release status separately.

- Use the [IDE workflow](../../tools/ide/README.md) for source-owned tests and
  generated tasks. Follow the
  [pre-release development guidance](../../AGENTS.md#pre-release-product-development).
- Follow the [authority and Git rules](../../AGENTS.md#authority-and-git)
  for routine synchronization and checkpoints. Use the
  [Walking Bridge guide](../../tools/walking-bridge/README.md) for its separate
  controller and worker rules.

## Coordination and handoffs

Reconcile active handoff decisions and checkpoints with current source.

In walking mode, discuss architecture and product direction with the developer.
In working mode, implement and verify agreed work and carry forward outstanding
actions. The main Codex chat owns integration, verification and reporting. For
cross-owner work, identify the responsible owner and affected consumers. Ask
for authority, verification or documentation
input when the scope calls for it. Use the [Codex Map](../../tools/ide/README.md#repository-and-codex-map)
to find pinned specialist chats. Executable subagents are separate from those chats.

After a meaningful checkpoint, update the relevant handoff or add a short one
if the work needs a shared record. Include what changed, what was verified,
what remains open and the next bounded action. Link the checkpoint when its
commit is available. Include relevant handoff updates in the routine checkpoint.
For cross-machine ownership transfers, use the
[FireUX handoff skill](../../.agents/skills/fireux-handoff/SKILL.md).

## Evidence claims

Name the verified scope. A typecheck proves compilation, an executable check
proves its exercised behavior, and a local result needs separate evidence for
live deployment. Reserve family or repository alignment claims for a comparison
across all maintained members in that scope.

## Authority and rule review

Human decisions set product intent. Current source and executable checks show
implemented behavior. Review a rule when source, consumers or verification
expose a concrete conflict. Before weakening an authority or safety boundary,
account for the affected consumers, consequences, transition and verification.

## Living-context maintenance

Update the owning context when a durable rule changes. Keep task status in
handoffs or reviews, and put current implementation explanations beside their
source. The [documentation map](../concepts/documentation.md) explains document
roles and maintenance.
