# Workspace and Kitchen Item checkpoint

2026-12-09 · Working-mode checkpoint following the
[context and capability handover](2026-12-09-context-capability-acquisition.md).

## Saved work

- Misebox and FireUX Platform use native `/workspace` routes with shared
  identity and generic navigation, and app-owned domain navigation. The
  reference Workspaces acquire the first explicit AppUser Entity reference.
- The Entity layers and models follow their owner-relative filesystem
  convention. Kitchen Items remain Kitchen-owned under the Menus navigation
  branch. [Kitchen Workspace](../../packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts)
  resolves the Kitchen and [Item Workspace](../../packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/composables/useKitchenItemWorkspace.ts)
  coordinates authorized Collection, Detail and mutation.
- Misebox's [Item Collection and Detail pages](../../projects/misebox/misebox-app/app/pages/workspace/menus/items/)
  preserve Concept B (Working Index) and Concept A (Portrait and Detail).
  The Collection offers search, classification and availability filters, and
  Pill and Card views. Detail offers in-place editing of name, description and
  classification and a direct availability switch through the same guarded
  update. The other seven Detail components remain semantic placeholders.
- Detail and Collection share the Core Pill and Card presentations. FirePhoto
  and Core semantic styles support the photography and typography. Availability
  comes from the canonical Kitchen Item while Menu placements retain their status.

## Evidence and open work

- Earlier signed-in Workspace checks displayed La Tap Berne in Misebox and
  FireUX in the Platform Project Workspace. The latest signed-in Misebox
  check loaded 35 Items, found Black Tiger al Ajillo through search and opened
  and directly reloaded its Detail. Concept B browser captures covered desktop
  and mobile, light and dark, both views and the phone filter drawer. Those
  captures used a local snapshot. An unavailable Item was simulated locally.
- Misebox server typechecking passed. Misebox client typechecking still
  reports errors in legacy Auth, User, AppUser, Kitchen, Menu and Service
  consumers, including direct Kitchen Item consumers outside the canonical
  route. Broader consumer, Entity data and host configuration alignment
  remains open, including Granite and Interlaken Bike Tours. The
  [Entity model cutover review](../reviews/2026-12-08-workspace-entity-model-cutover.md)
  records remaining data decisions.
- Review shared styling consolidation across the approved visual references.
  The reported `AppWordmark` server/client hydration mismatch and the earlier
  Item Detail Vite stylesheet 404 remain parked. The Vite issue was not
  reverified for this checkpoint.
- Resume only after the developer chooses the next bounded slice. Menu
  development was parked at the Kitchen Item checkpoint.

## Menu Workspace follow-up

- The [Menu Collection](../../projects/misebox/misebox-app/app/pages/workspace/menus/index.vue)
  reads the selected Kitchen's saved Menus. Native Menus open through the
  manager-authorised Detail read. The approved Collection uses near-square
  Menu Cards, with one full-card link for each eligible Menu.
- The [Menu Detail page](../../projects/misebox/misebox-app/app/pages/workspace/menus/%5BmenuId%5D.vue)
  uses the acquired Menu name in the breadcrumb. Its approved portrait spread
  composes the cover and the Kitchen, Items, Services, Theme, Translations,
  Publishing and Notifications placeholders independently.
- La Tap Berne's Drinks draft gained only `visible: false` and `items: []`.
  Readback verified the two fields and the unchanged published Menu document
  versions. Specials, Comida Casera and their placements remain on the
  historical shape. The Drinks preimage is retained locally outside Git.
- Verified the signed-in Drinks flow from Collection, keyboard activation
  and direct Detail reload. Both approved layouts were checked in the browser
  on desktop and mobile in light and dark modes. Existing client type errors
  remain outside the changed Menu files.
- Services is the next capability family. Menu editing, live preview, themes,
  translations and the published Menu cutover remain separate slices.
