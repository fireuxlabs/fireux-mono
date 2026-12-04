# Working in FireUX Workspace

Follow the [root operating agreement](../../../AGENTS.md). This file defines
the Workspace-specific application of the approved entity contract.

## Workspace first

- A Workspace is the operating and configuration environment for an entity.
  Build the operator's actual workflow first, then decide how its results
  should be exposed to public consumers when a public requirement exists.
- `useEntityWorkspace()` composes `useEntity()` and the entity's capabilities.
  The dependency goes from Workspace to CRUD, not the reverse. Do not copy
  entity acquisition, mutation or caching into a second authoritative layer.
- Scope functions and tools by capability, e.g.
  `useKitchenWorkspace().capabilities.items`. A capability can represent
  records, configuration, calculations or multi-entity workflows. It is not
  necessarily a collection. The capability can call the appropriate child
  entity composable for its own CRUD.
- Add capabilities modularly as needed. Do not create speculative layers,
  restore inactive features merely to preserve parity, or require every
  entity to implement the same set of capabilities. Package responsibility
  determines where the owning composables live.
- Use Project as the small reference Workspace entity. Use Kitchen as the
  richer stress test, not a source of mandatory complexity for Project.

## Public exposure is a later decision

A Workspace frequently configures information or services that will eventually
be public, such as descriptions, menus, prices and operating hours. Other
capabilities are internal, such as team operations and commercial margins.

When a public requirement arises, decide explicitly which results are public,
how they are acquired or published, and what must remain private. A public
consumer should receive only the permitted data and public behaviour, not the
operator's private state, tools, authorization or internal workflows. Enforce
the public/private boundary in the data access and trusted server contracts;
hiding UI alone is insufficient.

Do not assume every capability needs a public counterpart, that all Workspace
data becomes public, or that a separate publishing abstraction is required.
The public architecture is deliberately not prescribed yet. Design it when the
real requirement arrives; preserve current authorized public workflows.

This guidance establishes direction, not permission to implement, migrate,
publish or deploy.
