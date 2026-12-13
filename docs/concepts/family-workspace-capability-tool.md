# Workspace, capability, and Tool

Updated: 2026-12-13
Ref: 199b66512f
Role: map, not canon

## Product hierarchy

| Term | Responsibility |
| --- | --- |
| Workspace | The operator's working environment, usable before Entity selection. |
| Capability | A coherent responsibility operating on shared context or the selected Entity. |
| Tool | A bounded operation or experience with an explicit input and result. |

Use a capability when an operator needs to manage Records, relationships,
settings, or a workflow owned by the Entity. A Tool can also be offered
through another authorized experience. Navigation, packaging, and commercial
entitlement do not grant access to data or determine where records live.

## Capability discovery

Trace records what operators need to know, do and accomplish as flat
information, capability and process inventories. Keep evidence and uncertainty
with each entry. [Shape](../ai/giraffe-context.md#method) groups those entries
by operator and observable outcome, compares alternatives and checks for
gaps, overlap and dependencies. Preserve the discovery findings before
comparing them with existing software.

During product alignment, apply the [capability conventions](workspace.md#capability-conventions).
A candidate needs product approval before it enters scope. A grouping alone
does not mandate a page, navigation entry or shared implementation.

## Responsibility, persistence and server orchestration

The Entity owns its operations. The Workspace consumes their contract and
composes capabilities. The App owns routing and layout. A trusted server
command owns domain validation, authority and persistence. Read acquisition
and command completion stay scoped to the same account and resource.

- [Kitchen](../../packages/extensions/fireux-kitchens/README.md#native-kitchen-layer)
  demonstrates a lazy capability for Kitchen-owned Items.
- [Menu](family-menu.md#native-menu-contract) is a Kitchen-scoped Entity
  that owns its placements. Kitchen Workspace consumes the Menu Entity
  contract.

See [Workspace](workspace.md), [Entity classification](entities.md), and
[Tool provider ownership](tool-provider.md). Follow real consumers before
introducing a reusable workflow or storage abstraction.
