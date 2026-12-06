# Workspace, capability, and Tool

Updated: 2026-12-06
Ref: 2d514ec23
Role: map, not canon

## Product hierarchy

| Term | Responsibility |
| --- | --- |
| Workspace | The operator's management environment for an Entity. |
| Capability | A coherent domain responsibility available in that environment. |
| Tool | A bounded operation or experience with an explicit input and result. |

Use a capability when an operator needs to manage Records, relationships,
settings, or a workflow owned by the Entity. A Tool can also be offered
through another authorized experience. Navigation, packaging, and commercial
entitlement do not grant access to data or determine where records live.

## Responsibility, persistence and server orchestration

The Entity owns its operations. The Workspace consumes their contract and
composes capabilities. The App owns routing and layout. A trusted server
command owns domain validation, authority and persistence. Read acquisition
and command completion stay scoped to the same account and resource.

- [Project](../../packages/extensions/fireux-projects/README.md#project-workspace-reference)
  demonstrates managing linked Ecosystems without owning their identity.
- [Kitchen](../../packages/extensions/fireux-kitchens/README.md#native-kitchen-layer)
  demonstrates a lazy capability for Kitchen-owned Items.
- [Menu](family-menu.md#native-menu-contract) is a Kitchen-scoped Entity
  that owns its placements. Kitchen Workspace consumes the Menu Entity
  contract.

See [Workspace](workspace.md), [Entity classification](entities.md), and
[Tool provider ownership](tool-provider.md). Follow real consumers before
introducing a reusable workflow or storage abstraction.
