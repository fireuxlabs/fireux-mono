# FireUX task guidance

Updated: 2026-12-04
Role: living context
Scope: repository-wide

[AGENTS.md](../../AGENTS.md) holds the operating requirements. Follow the
[README spine](../../README.md) to the owner and consult the sections below
when their subject applies.

## Native source placement

Use the [FireUX spine](../concepts/fireux.md#active-spine) and
[runtime ownership map](../concepts/runtime-filesystem.md). The native spine
supplies the runtime boundaries and discovery entry points. Entity and record
owners determine placement within those boundaries. Check the owning layer
and the consuming App's generated Nuxt declarations after changing discovery.
The runtime map links the current reference families and calls out ownership
decisions that are still open.

## UI implementation references

Use the owning App or package’s component and layout guidance. Core’s
[native layer and App component entry points](../../packages/core/fireux-core/README.md)
are documented at the package root.
For routes across App experiences, see the
[native page and layout convention](../concepts/workspace.md#app-experiences-and-page-structure).

During the native rebuild, establish the working Collection, Detail, Create
and Edit paths first. Use Nuxt UI defaults. Add loading, empty and error
presentation when the workflow needs it. Keep authorization, account isolation,
validation and data integrity in place from the start.

## Data and mutations

Identity, membership, subscription and resource access are separate facts.
Public projections omit protected data. Named server commands verify the
actor and exact target independently of client Firestore Security Rules.
Use native Firebase and VueFire for authorized reactive acquisition. The
independent Core database foundation is a separate implementation phase.
See the [Firestore handoff](../handoffs/2026-12-04-development-context-and-firestore-architecture.md).
Use the [mutation context](firestore-mutations-context.md) and the owning App's
release policy for Firestore work. Open development Rules apply only to their
approved scope. Stored data, authored Rules and deployed Rules require separate
evidence. Check deployed policy through authorized readback.

## Working and verification rules

- Use the [IDE workflow](../../tools/ide/README.md) for source-owned tests and
  generated tasks. Match verification to the change and its risk.
- Use the primary worktree on `main` for routine work. For an authorized
  checkpoint, follow the Mandatory Git rules in `AGENTS.md`, run `pnpm gitsave`
  and verify local HEAD against GitHub `main`. Use the
  [Walking Bridge guide](../../tools/walking-bridge/README.md) for its separate
  controller and worker rules.

## Coordination and handoffs

Reconcile active handoff decisions and checkpoints with current source.

The developer approves decisions and scope. In walking mode, discuss
architecture and product direction. In working mode, implement and verify
the authorized work and carry forward outstanding actions. The main Codex
chat tracks decisions and owns integration, verification and reporting. For
cross-owner work, identify the responsible owner and affected consumers. Ask
for authority, verification or documentation
input when the scope calls for it. Use the [Codex Map](../../tools/ide/README.md#repository-and-codex-map)
to find pinned specialist chats. Executable subagents are separate from those chats.

After a meaningful checkpoint, update the relevant handoff or add a short one
if the work needs a shared record. Include what changed, what was verified,
what remains open and the next bounded action. Link the checkpoint when its
commit is available. Include the handoff in the authorized GitHub save when
the work is ready for review. For cross-machine ownership transfers, use the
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
