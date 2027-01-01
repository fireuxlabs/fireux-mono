<!-- docs/ai/gpt-context.md -->
# FireUX task guidance

Use [AGENTS.md](../../AGENTS.md) for authority and workflow. Apply its
[completion standard](../../AGENTS.md#verify-and-report) to engineering work.
Consult only the relevant owner and topic below.

Use [FireUX Ignite](../concepts/ignite.md) for the agreed development process.
Scale the investigation to what remains uncertain.

## Native source placement

For [Core](../../packages/core/fireux-core/AGENTS.md), start with its package
and layer entry points. Verify shared shell and CSS changes through
[Blank](../../projects/fireux/fireux-blank/nuxt.config.ts) and the consuming Apps.
The [Ecosystem](../../packages/ecosystem/fireux-fireux/nuxt.config.ts) supplies
Core inheritance independently of optional extensions. Apply [Workspace](../../packages/extensions/fireux-workspace/AGENTS.md)
or [Kitchen](../../packages/extensions/fireux-kitchens/AGENTS.md) instructions
when the assignment concerns those packages.

The [Canon](../concepts/fireux.md#native-source-conventions) defines conventions,
[Entities](../concepts/entities.md) classifies responsibilities and the
[runtime map](../concepts/runtime-filesystem.md) explains placement. Verify
discovery changes against the layer and consuming App’s Nuxt declarations.

For capability and tool design, follow the [AI principles](../concepts/fireux.md#ai).
See [Menu Reader](../../packages/extensions/fireux-ai/README.md#menu-reader)
for an example of how to divide responsibilities.

## UI implementation references

Check [presentation conventions](../concepts/fireux.md#presentation) and the
affected App’s pages and layouts. For a comparable capability, the
[Menu reference](../concepts/runtime-filesystem.md#reference-capability)
illustrates composition. For [Workspace](../concepts/workspace.md), check the
shared parent and layout as well.

## Data and mutations

Distinguish identity, membership, subscription and resource access. Trusted
commands verify actor and target independently of browser Rules. Consult
[Core SDK bindings](../../packages/core/fireux-core/README.md#firestore-foundation)
and [mutation guidance](firestore-mutations-context.md). Verify deployed policy
by authorised readback for hosted access or release. Authored Rules, deployed
Rules and stored data require separate evidence.

## Working and verification rules

Choose [native checks](../../tools/ide/README.md) for the affected consumer.
For [architectural alignment](../../AGENTS.md#rebuild-core-outward), verify each
retained consumer in scope and report any gaps.

## Coordination and handoffs

In walking mode discuss direction. In working mode the assigned owner verifies
and reports agreed work. For a transfer, record verified scope, open decisions
and the next action. Use the [handoff skill](../../.agents/skills/fireux-handoff/SKILL.md)
for cross-machine transfers. Consult historical evidence for a specific question.

## Living-context maintenance

Keep scoped guidance focused on stable ownership, source, authority and checks.
Refresh it with the owner when those change. Update global guidance only for
repository-wide changes. See [documentation roles](../concepts/documentation.md).
