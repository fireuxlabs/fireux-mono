# Entity Detail

Updated: 2026-12-15
Role: map, not canon

## Reader ownership and evidence

Follow the [acquisition contract](fireux.md#client-acquisition). The examples
below show current readers and presentation, including the separate Menu
Detail composable awaiting alignment.

| Reference | Current source |
| --- | --- |
| Kitchen Detail | [Kitchen composable](../../packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchen.ts) and [native layer](../../packages/extensions/fireux-kitchens/README.md#native-kitchen-layer) |
| Menu Detail | [Menu composable](../../packages/extensions/fireux-kitchens/entities/Menu/composables/useKitchenMenuDetail.ts) and [Menu contract](family-menu.md#native-menu-contract) |
| Generic Item Detail | [Core Item Detail](../../packages/core/fireux-core/entities/Item/components/Detail.vue) and [shared hospitality presentation](../../packages/ecosystem/fireux-misebox/README.md#misebox-item) |

## Shared spine

A public projection and an operator Detail can represent the same identity
with different authority and available fields. Make loading, absence, and
access failure distinguishable. Reuse authorized acquisition within its
scope. Release listeners and stale results when the account or record changes.

Follow the native [runtime map](runtime-filesystem.md) and
[page and layout convention](workspace.md#app-experiences-and-page-structure).
