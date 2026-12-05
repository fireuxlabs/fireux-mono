# Working in FireUX Kitchens

Follow the [root operating agreement](../../../AGENTS.md) and
[Workspace instructions](../fireux-workspace/AGENTS.md). The
[package README](README.md) describes the current runtime.

`useKitchen()` owns Kitchen operations. For an exact Kitchen,
`useKitchen({ id }).capabilities.items` owns access to KitchenItem records.
`useKitchenWorkspace(id).capabilities.items` reuses the same operations.
Keep acquisition lazy and use explicit Kitchen and Item IDs. Keep Item code
under Kitchen's `records/Item/`. KitchenItem needs no standalone public
composable.

Preserve Kitchen authorization and trusted operations. Decide which
capability results may be public before exposing any internal workflow or
data. The nutrition example in the
[Workspace handoff](../../../docs/handoffs/2026-12-04-walking-to-working-entity-workspace.md)
remains parked.
