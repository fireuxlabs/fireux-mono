# Entity Detail

Updated: 2026-12-06
Ref: 2d514ec23
Role: map, not canon

## Reader ownership and evidence

Entity Detail acquires one authorized record using the owning composable.
The consuming experience supplies an explicit Entity ID where required. The
consuming App chooses the layout and composes the owning views.
Presentation consumes the acquired data. It can expose slots for
App-specific actions and capabilities.

| Reference | Current source |
| --- | --- |
| App Detail | [App composable](../../packages/core/fireux-core/entities/App/composables/useApp.ts) and [Detail](../../packages/core/fireux-core/entities/App/components/Detail.vue) |
| Kitchen Detail | [Kitchen composable](../../packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchen.ts) and [native layer](../../packages/extensions/fireux-kitchens/README.md#native-kitchen-layer) |
| Menu Detail | [Menu composable](../../packages/extensions/fireux-kitchens/entities/Menu/composables/useMenu.ts) and [Menu contract](family-menu.md#native-menu-contract) |
| Generic Item Detail | [Core Item Detail](../../packages/core/fireux-core/entities/Item/components/Detail.vue) and [shared hospitality presentation](../../packages/ecosystem/fireux-misebox/README.md#misebox-item) |

## Shared spine

A public projection and an operator Detail can represent the same identity
with different authority and available fields. Make loading, absence, and
access failure distinguishable. Reuse authorized acquisition within its
scope. Release listeners and stale results when the account or record changes.

Follow the native [runtime map](runtime-filesystem.md) and
[page and layout convention](workspace.md#app-experiences-and-page-structure).
