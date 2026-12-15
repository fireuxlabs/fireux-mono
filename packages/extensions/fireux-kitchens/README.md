<!-- packages/extensions/fireux-kitchens/README.md -->
# FireUX Kitchens

Updated: 2026-12-15
Role: package landing map, not canon

`fireux-kitchens` owns reusable Kitchen domain contracts, Workspace surfaces,
Tools and trusted server behaviour. Apps install and compose the package.
Follow the [repo working rules](../../../AGENTS.md). Start with the source owner
for the relevant Kitchen capability.

See the [Menu and service glossary](docs/menu-service-glossary.md) for Kitchen
terminology and the current customer/staff boundary.

## Native Kitchen and its records

The [Kitchen instructions](AGENTS.md) define the Entity and capability
boundaries for the native Workspace.

The [Kitchen MVP contract](entities/Kitchen/shared/kitchen.model.ts) requires a
name, description and visibility. Missing visibility reads as `false`.
Currency can be absent until pricing Menu Items or recording expenses.
Firestore supplies the ID through the document path. Workspace
creation writes an empty description and `visible: false` with the typed
Misebox AppUser reference in one transaction. Workspace access comes from
that reference. Publication slugs, branding, Place links, assignments and
audit metadata sit outside the active Kitchen contract. Existing stored
fields are preserved.


New Kitchens receive Food (`food`), Drinks (`drinks`) and Merchandise
(`merchandise`) in that order. Each starts empty and unpublished. The Kitchen,
membership reference and three Menu documents are created in one transaction.
The document ID alone determines default identity and order. The Workspace
protects the stored name and offers no Menu deletion operation.
Descriptions, placement order and prices remain editable. Existing Kitchens receive no backfill.

[Menu](entities/Menu/shared/menu.model.ts) is a Kitchen-scoped Entity.
Its ordered placements reference existing Kitchen Items and carry an optional
selling price in Kitchen currency. The Menu owns its name, description and
ordered sections and placements. Creation and updates recheck the Kitchen reference in their
transactions. Removing a placement leaves the Item intact. The
[customer projection](entities/Menu/server/public.ts) reads only explicitly
published Menus and resolves Items within that Kitchen.

The native layer follows the [entity-first placement convention](../../../docs/concepts/runtime-filesystem.md).
Kitchen and Menu have separate source roots within each runtime that owns code.

Future branches use `offerings`, `orders`, `ingredients`, `recipes`, `prep`,
`stations`, `team` and `integrations` when their capabilities are implemented.
The native preparation branch is `prep`. Stored historical branches retain
their existing data.

## Kitchen identity

Kitchen displays the common Identity capability as **Identity & Brand**.
The accepted MVP covers Name, Description and Currency.

The [current editor](entities/Kitchen/components/Identity.vue) saves name and
description independently on blur. The landing only displays those fields.
Currency requires explicit confirmation. The [Kitchen update](entities/Kitchen/server/update.ts)
prevents changing a configured currency. Visibility editing is deferred
until a product decision defines what `visible` controls and for whom.
[Menu publication](entities/Menu/server/public.ts) has its own flag.

Keep Settings at `/workspace/settings` above the Kitchen pill until a concrete
configuration need justifies controls. Defer logo, cover image and additional
branding until functional MVP coverage is complete.

## Native Kitchen layer

The [native Kitchen layer](nuxt.config.ts) is consumed as `fireux-kitchens/layer`
by [Misebox](../../../projects/misebox/misebox-app/README.md) and the
[Bären Tenant preview](../../../projects/misebox/baeren-ringgenberg/native/README.md).
Its server routes provide authenticated collection and Detail for
authorized Kitchens.
Misebox uses the default `runtimeConfig.kitchen` scope of `owned`. A deployment
with `scope: 'designated'` must set a valid Kitchen document `id` in its private
runtime config. The server read boundaries restrict collection and detail to
that document. The verified caller’s Misebox AppUser at
`apps/misebox-app/users/{uid}` must contain the exact `{ type: 'kitchen', id }`
in `myWorkspaces` for Collection, Detail and updates. The server owns the
array and rechecks the reference in write transactions. The authored
Firestore Rules use the same relationship for direct reads. Kitchen root
writes go through trusted Nitro operations.
[`useKitchen()`](entities/Kitchen/composables/useKitchen.ts) establishes scope without a read.
`.collection()` uses GET `/api/kitchen` for the directory. `.detail(id)` uses
GET `/api/kitchen/:id` for access and PATCH on the same resource for edits.
Its `kitchenDetail` contract exposes `data`, `status`, `error`, `refresh` and `update`.
The browser binds VueFire on mount. The document source stays empty until
Nitro authorizes the selected Kitchen. This keeps the client subscription's
prefetch hook out of setup while Vue generates the Workspace hydration IDs.
[`provideKitchenWorkspace()`](entities/Kitchen/composables/useKitchenWorkspace.ts)
uses the first Kitchen reference in AppUser `myWorkspaces`. The Misebox
layout acquires one live Kitchen for the sidebar and editor.
The provider follows [Workspace creation](../../../docs/concepts/workspace.md#workspace-creation)
through POST `/api/kitchen/workspace/provision` in the owned Misebox App.
[Creation](entities/Kitchen/server/create.ts) reuses Core App admission and
exact membership validation in the transaction. It checks the UID-named
Kitchen for collisions before writing the Kitchen, reference and default Menus.
Descendants use `useKitchenWorkspace()`.

The Kitchen Item catalogue stores name, description and category under
`kitchens/{id}/items/{itemId}`. New Items require one [Item category](entities/Kitchen/records/Item/shared/item.model.ts)
in `category` (`food`, `drink` or `merchandise`). Existing Items can omit it.
Only an explicit valid selection changes classification. Firestore supplies
the Item ID. The Workspace
can list, acquire, create and update native Items. Creation and updates
recheck the Kitchen reference in their transactions. Updates patch the
submitted fields and preserve stored data outside the catalogue contract.

Default Menus automatically include Items matching their category. Existing
custom Menus retain explicit mixed membership. [Menu Studio](entities/Menu/components/Studio.vue)
edits sections and embedded MenuItems. Covers, previews and guest pages resolve
one [Menu appearance](entities/Menu/shared/theme.ts) independently of Kitchen.
The same authorised Menu update transaction validates appearance choices,
edits custom names and protects default names. The Collection status button
controls publication without opening Studio.
Locked opportunities in the Collection create no records.
See [publication](../../../docs/concepts/family-menu.md#publication-and-customer-access).

## Kitchen shift records

[Shift entries](entities/Kitchen/records/Shift/shared/shift.model.ts) live at
`kitchens/{id}/shift-entries/{entryId}`. Seven operational books share
dated entries with book-specific fields, states and validation. Writes check
Kitchen access and revision in the transaction. Reports derive
totals from the same entries. Team records confer no access. Finance records
expenses only. The books load the Kitchen's history on demand.

## Development order

Develop Kitchen → Items → Menus. Service and Order workflows are deferred.
The [Menu family map](../../../docs/concepts/family-menu.md#catalogue-and-order-dependency-direction)
records their future responsibilities. The published Menu remains
independent of Services.

## Runtime retirement

The Kitchen Entity and Workspace composables live in
[`entities/Kitchen/`](entities/Kitchen/). The former Kitchen runtime, its routes, and the legacy module and layer
registrations are retired and available in Git history. The package still contains separate Menu, Ingredient, and User
runtime code from earlier implementations.

## Workspace Kitchen and Items

Use the native reference above for current Kitchen management. The
[Item and Service source review](../../../docs/audits/2026-11-29-misebox-item-and-service-review.md)
records earlier consumers and compatibility evidence. It does not authorize
a migration, deployment, or access change.
