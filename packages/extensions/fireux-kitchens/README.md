<!-- packages/extensions/fireux-kitchens/README.md -->
# FireUX Kitchens

Updated: 2026-12-16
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
that reference. Publication slugs, Place links, assignments and
audit metadata sit outside the active Kitchen contract. Existing stored
fields are preserved.


New Kitchens receive Food (`food`), Drinks (`drinks`) and Merchandise
(`merchandise`) in that order. Each starts empty and unpublished. The Kitchen,
membership reference and three Menu documents are created in one transaction.
The document ID alone determines default identity and order. The Workspace
protects the stored name and offers no Menu deletion operation.
Descriptions, offering order and prices remain editable. Existing Kitchens receive no backfill.

[Menu](entities/Menu/shared/menu.model.ts) is a Kitchen-scoped Entity.
Each MenuItem references one Kitchen Item. Sections order offerings by ID.
An offering owns its single price or named option totals and optional extras.
Removing a section keeps its offerings. Removing an offering keeps the Item.
Creation and updates recheck the Kitchen reference in their transactions. The
[customer projection](entities/Menu/server/public.ts) reads only explicitly
published Menus and resolves Items within that Kitchen.

The native layer follows the [entity-first placement convention](../../../docs/concepts/runtime-filesystem.md).
Kitchen and Menu have separate source roots within each runtime that owns code.

Future branches use `offerings`, `orders`, `ingredients`, `recipes`, `prep`,
`stations`, `team` and `integrations` when their capabilities are implemented.
The native preparation branch is `prep`. Stored historical branches retain
their existing data.

## Kitchen identity

The landing displays the saved Kitchen name and description. Misebox has
deferred [Identity & Brand editing](entities/Kitchen/components/Identity.vue).
[Currency](entities/Kitchen/components/Currency.vue) remains available in Menu Studio.
Currency requires explicit confirmation. The [Kitchen update](entities/Kitchen/server/update.ts)
prevents changing a configured currency. Visibility editing is deferred
until a product decision defines what `visible` controls and for whom.
[Menu publication](entities/Menu/server/public.ts) has its own flag.

Keep Settings at `/workspace/settings` above the Kitchen pill until a concrete
configuration need justifies controls. The [Kitchen Pill](entities/Kitchen/components/Pill.vue)
uses the existing optional `logo_image` from the authorised Kitchen read.
The projection accepts HTTPS Firebase Storage URLs. No Place read is required.
Missing or unavailable logos use the Kitchen icon. Logo editing, cover images
and other branding controls remain deferred.

## Native Kitchen layer

The [native Kitchen layer](nuxt.config.ts) is consumed as `fireux-kitchens/layer`
by [Misebox](../../../projects/misebox/misebox-app/README.md).
The [server guard](entities/Kitchen/server/read-scope.ts) accepts only
`misebox-app` with `runtimeConfig.kitchen.scope` set to `owned` and an empty
Kitchen ID. A previous tenant designation denies access.
The verified caller’s Misebox AppUser at
`apps/misebox-app/users/{uid}` must contain the exact `{ type: 'kitchen', id }`
in `myWorkspaces` for Collection, Detail and updates. The server owns the
array and rechecks the reference in write transactions.

[`useKitchen()`](entities/Kitchen/composables/useKitchen.ts) establishes scope without a read.
`.collection()` and `.detail(id)` independently acquire the authorised
[projection](entities/Kitchen/server/read.ts) through GET `/api/kitchen`
and GET `/api/kitchen/:id`. Detail exposes `data`, `status`, `error`, `refresh`
and `update`. A successful PATCH merges the saved fields into the same
account and Kitchen. A denied Kitchen edit clears that Detail.
Other operators’ edits appear on refresh or reacquisition. No browser
Firestore read or listener is required.

[`useKitchenWorkspace()`](entities/Kitchen/composables/useKitchenWorkspace.ts)
selects the first Kitchen reference. The Footer and editors consume keyed
Detail. The [Workspace entrance](../../../docs/concepts/workspace.md#workspace-creation)
offers explicit creation through POST `/api/kitchen/workspace/provision`.
[Creation](entities/Kitchen/server/create.ts) checks the empty reference list
inside the transaction and uses a generated Kitchen ID. Existing IDs remain valid.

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

Misebox retains the Shift components and endpoints. Its book and report routes
currently show headings without acquiring entries.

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
