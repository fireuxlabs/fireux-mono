# Working in FireUX Kitchens

Follow the [root operating agreement](../../../AGENTS.md) and
[Workspace instructions](../fireux-workspace/AGENTS.md). The
[package README](README.md) describes the current runtime.

In the approved direction, `useKitchen()` owns Kitchen operations.
`useKitchenWorkspace().capabilities.items` manages Items in the selected
Kitchen and delegates record operations to `useKitchenItem()`.
KitchenItem belongs under Kitchen's `records/Item/` and takes an explicit
Kitchen scope when used independently of Workspace.

Preserve Kitchen authorization and trusted operations. Decide which
capability results may be public before exposing any internal workflow or
data. The nutrition example in the
[Workspace handoff](../../../docs/handoffs/2026-12-04-walking-to-working-entity-workspace.md)
remains parked.
