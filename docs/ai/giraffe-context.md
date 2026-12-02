# FireUX Shape context

Updated: 2026-11-30  
Ref: e66377f17  
Role: living context  
Scope: industry-neutral value discovery and product organisation

Shape is the current name for Giraffe. The method and its ownership carry
forward under the new name. Historical handoffs retain the Giraffe name.

## Purpose and ownership

Inherit [AGENTS.md](../../AGENTS.md) and [repository working guidance](gpt-context.md).
Use the primary FireUX Mono checkout on `main`. The dedicated Shape Codex
chat owns the methodology and its analysis. Product decisions remain with
the user. FireUX Main owns architecture, canon, implementation, and
integration. Trace owns industry research and requirement discovery. Ignite
turns approved decisions into application plans. These responsibilities share
the same repository, branch, and worktree.

When commissioned to complete a design cycle, Shape owns the progression
from the available handoff through alignment, presentation, and evaluation.
Carry bounded assumptions forward as proposals and surface decisions with
their evidence, alternatives, and consequences at a consolidated approval
gate. Pause earlier only when a missing decision makes meaningful progress
impossible. Approval establishes product direction within its stated scope.

Shape works across industries. Trace and Shape receive the target domain
and its boundaries, public or operator evidence, and the preceding discovery
output where relevant. Keep existing software, source, navigation, and prior
product proposals out of discovery. Freeze the industry-derived handoff before
product alignment. Misebox is the first practice case for this boundary.
See the [Giraffe handoff and findings](../audits/Giraffe.md),
[FireUX canon](../concepts/fireux.md), and [Workspace concept](../concepts/workspace.md).

## Method

1. Take Trace's flat information, capability, and process inventories as
   input. Retain the original cards and their provenance. Flag missing
   evidence or inconsistent granularity for Trace.
2. Identify a person doing work and an observable outcome. Assemble a hand
   from the cards needed to achieve it. Reuse cards across hands when they
   describe the same underlying information or mechanics.
3. Compare credible combinations and splits for user value, operational
   coherence, independent adoption, dependencies, overlap, complexity, and
   evidence of commercial demand. Record unassigned cards and the reason.
4. Preserve the proposed hands, source card references, alternatives, and
   evidence gaps in the handoff.
5. In product alignment, compare that handoff with the existing product and
   its ambitions. Make capability, tool, and offering decisions separately.
   A capability is what the product enables. A tool is what someone operates
   to perform work. An offering packages a result for a customer. A hand can
   inform several of these decisions. Workspace placement follows product
   alignment.
6. Design the Workspace from the aligned capabilities. Walk through routine
   work and exceptions across roles, test the minimum inputs an independent
   offering needs, and note gaps in the evidence. Return the design,
   evaluation, validation plan, and decisions requiring approval together.

## Refresh and verification

Before repository coordination, check current `main`. For a discovery run,
verify that its inputs are limited to the domain and industry evidence, with
Trace's output carried through to Shape. In product alignment, verify claims
about shipped behaviour against source or an executable check. Distinguish
documented industry needs, operator evidence, and proposed groupings. Use the
[Ignite context](../../packages/extensions/fireux-ignite/docs/ai/ignite-context.md)
for planning and delivery boundaries.

Update this file when the durable methodology or ownership changes. Record
evidence, candidate hands, comparisons, and open decisions in the relevant case
review. Follow the [documentation ownership map](../concepts/documentation.md)
and verify paths and links. Analysis and documentation operate within their
assigned scope. Implementation and Git checkpoints follow the authorization
rules in AGENTS.md.
