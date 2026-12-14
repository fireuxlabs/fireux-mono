<!-- packages/extensions/fireux-kitchens/AGENTS.md -->
# Working in FireUX Kitchens

Follow the [root operating agreement](../../../AGENTS.md) and
[Workspace instructions](../fireux-workspace/AGENTS.md). The
[package README](README.md) describes the current runtime.

`useKitchen(id)` owns authorized Kitchen Detail. The layout calls
`provideKitchenWorkspace(workspace)` to select the first Kitchen reference,
handle initial creation for an empty AppUser reference array, and share
one live Kitchen. Descendants use `useKitchenWorkspace()` to consume that
scope. The composables live under `entities/Kitchen/composables/`.
Follow the [Kitchen identity scope](README.md#kitchen-identity). Verify the
operational meaning of Kitchen visibility before exposing its editor.

Prove Kitchen pipeline changes through the
ordinary authorised La Tap Berne Workspace workflow. Record temporarily
unaligned consumers for a later slice.
Item and Menu capabilities pass the selected Kitchen ID directly to their
Collection and Detail composables. Keep each read on demand. Availability belongs
to the Kitchen Item and must never rewrite Menu placements.

The verified account’s Misebox AppUser `myWorkspaces` Kitchen reference
authorizes reads and edits. Trusted creation writes the reference with the
Kitchen. Keep the reference server-controlled and recheck it inside write
transactions. Existing assignments and grants are stored history. Review advanced security
and Team roles separately before production release. Decide which
capability results may be public before exposing any internal workflow or
data. See the [Misebox Item contract](../../ecosystem/fireux-misebox/README.md#misebox-item)
for optional hospitality presentation.
