# Working in FireUX Kitchens

Follow the [root operating agreement](../../../AGENTS.md) and
[Workspace instructions](../fireux-workspace/AGENTS.md). The
[package README](README.md) describes the current runtime.

`useKitchen(id)` owns authorized Kitchen Detail. `useKitchenWorkspace()`
derives the active Kitchen ID from the primary or first Kitchen reference in
AppUser `myWorkspaces` and exposes Kitchen Detail on demand. Both live under
`entities/Kitchen/composables/`. Prove Kitchen pipeline changes through the
ordinary authorised La Tap Berne Workspace workflow. Record temporarily
unaligned consumers for a later slice.
`useKitchenItemWorkspace()` lives with the Item record and uses that Kitchen ID
to scope acquisition and updates. Keep each read on demand. Availability belongs
to the Kitchen Item and must never rewrite Menu placements.

Preserve Kitchen authorization and trusted operations. Decide which
capability results may be public before exposing any internal workflow or
data. See the [Misebox Item contract](../../ecosystem/fireux-misebox/README.md#misebox-item)
for optional hospitality presentation.
