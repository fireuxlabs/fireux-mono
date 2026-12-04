# Working in FireUX Kitchens

Follow the [root operating agreement](../../../AGENTS.md) and
[Workspace instructions](../fireux-workspace/AGENTS.md).

## Kitchen entity and Workspace

- `useKitchen()` owns Kitchen CRUD. `useKitchenWorkspace()` coordinates
  operating a Kitchen through capability-scoped functions.
- Kitchen is the rich stress test of the entity/Workspace contract; Project
  remains the simple reference.
- KitchenItem is the active child entity in the present rebuild. Its own
  `useKitchenItem()` owns the record's CRUD through the Kitchen-owned
  `records/Item/` spine. It must remain usable without a Workspace; pass
  the Kitchen identity and enforce the appropriate access scope.
- `useKitchenWorkspace().capabilities.items` is the Kitchen-first lens:
  managing Items in the selected Kitchen. It delegates Item CRUD to the
  Item composable and houses capability-specific tools and workflows.
  Not every future capability will be a collection.
- Do not restore historical Kitchen readers, interface layers, selection
  wrappers or capability files solely because they exist. Bring forward
  functionality as current product requirements justify it. Keep shared
  authorization and trusted server operations intact.

## Example: nutrition (parked, not implementation scope)

When nutritional information is needed, start with the operator's tool under
the Items capability. For example, a chef could calculate and review an
Item's nutrition through that capability. Keep the calculation workflow in
its relevant capability instead of introducing an unowned utility layer or
a speculative public composable.

When customers need nutritional information, explicitly decide what results
are public and how they are exposed. A public consumer may need the reviewed
nutritional values, not the private calculation workflow, internal context or
other private Kitchen data. Do not prescribe a public data model or publishing
mechanism before that requirement exists.

The same development sequence can apply to other Kitchen configuration and
capabilities. Menus, prices and opening hours may eventually be public;
private operational and financial information is not public by default.
Nutrition is an architectural example only, not an instruction to implement it
now. SEO is also deferred for the current rebuild phase.
