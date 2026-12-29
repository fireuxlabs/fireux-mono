<!-- docs/concepts/family-menu.md -->
# Menu family

Role: map, not canon

## Purpose

Map the people, records, and workflows that turn a Kitchen's Items into a
customer offer. The [Kitchen package](../../packages/extensions/fireux-kitchens/README.md)
owns the source. The [Misebox App](../../projects/misebox/misebox-app/README.md#menu-management-and-publication)
documents the operator and customer flows available in the native App.

## Family in one view

| Concept | Owner and responsibility |
| --- | --- |
| Kitchen | Workspace Entity that owns reusable Items and the operating currency |
| KitchenItem | Kitchen-scoped Entity that owns reusable catalogue identity and availability |
| Menu | Kitchen-scoped Entity that organizes MenuItems and owns its publication state |
| Offering (`MenuItem` in code) | A commercial placement of one Kitchen Item on a Menu |
| MenuSection | Heading with an ordered list of MenuItem IDs |
| ItemOption | Named alternative with its complete selling price |
| ItemExtra | Optional addition with its incremental amount |
| Service | Customer access and serving context for selected Menus |
| Order | Customer commitment, with its own submission and fulfilment lifecycle |

KitchenItem can exist with no Menu. A Menu can exist with no Service or Orders.
Customer-facing presentation can reuse the Misebox Item Detail.
The owning domain retains acquisition and authority.

## Agreed ownership and delivery direction

Complete the operator journey from bringing an existing Menu online through
daily maintenance and customer sharing before unrelated enrichment.

- Kitchen Item owns its name, description, one category (`food`, `drink` or
  `merchandise`), photography and availability. It carries no Menu
  memberships, serving sizes, selling options or standard selling prices.
- Menu owns identity, presentation, publication, sections and commercial
  composition. Several MenuItems may use the same preparation, such as a
  tapa and a side. Each has its own name override, pricing and extras.
- Future Order lines capture the selected MenuItem and quantity. Fulfilment
  coordinates delivery of that selection.

## Native Menu contract

[Menu](../../packages/extensions/fireux-kitchens/entities/Menu/shared/menu.model.ts)
lives at `kitchens/{kitchenId}/menus/{menuId}`. Its embedded `items` have stable
Menu-local IDs. Each `item_id` references a preparation in the same Kitchen.
A section owns its name, optional description and ordered `menuItemIds`.
A MenuItem can appear once in each of several sections. Editing that MenuItem
changes every appearance. Reordering one section changes only its list.

Unassigned is derived from active MenuItems with no section reference, in
Menu order. Removing a section keeps all MenuItems and other references.
Preview and the guest page use the same groups. They omit empty headings,
show Unassigned without a heading and exclude internal IDs from customer rows.

The Kitchen's `menus` subcollection determines which Menus exist.
[Create a Menu](../../packages/extensions/fireux-kitchens/entities/Menu/server/create.ts)
with a name and optional description. Names may repeat. Blank Menus start empty.
The [import](../../packages/extensions/fireux-kitchens/entities/Menu/server/import.ts)
combines the selected pages into one Menu. Both start unpublished.
Import leaves all other Menus untouched.
Item creation saves only the catalogue Item. Menu owns assignment of an
existing Item. Every Menu accepts mixed categories.
Renaming a Menu or reclassifying an Item leaves membership intact.

Before using the new shape against existing placements, rehearse the transition
in [the emulator](../../tests/misebox.test.js). Retain the preimage and document
version, assign stable IDs and transfer each former `section_id` into the
corresponding ordered list. Review duplicate sources, dangling links and mixed
formats separately. Compare public output and verify rollback with a version
precondition. Hosted cutover requires separate approval.

The [server readers](../../packages/extensions/fireux-kitchens/entities/Menu/server/read.ts)
project `MenuCard` summaries and validate the selected Menu. Studio and Workspace
share one [editor](runtime-filesystem.md#reference-capability) for authorised operators.
The [base update](../../packages/extensions/fireux-kitchens/entities/Menu/server/update.ts)
accepts name and description. The handler rechecks Kitchen access inside the
write transaction. Appearance, publication, sections and MenuItems are
[separate commands](../../packages/extensions/fireux-kitchens/entities/Menu/shared/menu.command.ts)
handled by the [Menu action endpoint](../../packages/extensions/fireux-kitchens/server/api/kitchen/%5Bid%5D/menus/%5BmenuId%5D/actions.post.ts).
The editor can save an Item and then add it to the Menu. A failed assignment
leaves the saved Item in the catalogue.

The [Menu reader](../../packages/extensions/fireux-kitchens/entities/Menu/server/read.ts)
derives Item Detail's **Appears on** list from the acquired Item and one
Kitchen-scoped query of stored MenuItems. Item links target a MenuItem ID.

## Appearance and access

An optional Menu-owned `theme` sets background, foreground, accent and two
typefaces. Themes without an accent resolve the palette's default. The accent
highlights section headings. Covers, previews and public pages resolve the same
[Menu defaults](../../packages/extensions/fireux-kitchens/entities/Menu/shared/theme.ts).
Kitchen appearance is independent. The server validates supported choices and
projects display fields only.

The authorised Menu transaction validates appearance changes.
Each Menu can be renamed and published independently.

## Item offer denomination

Kitchen supplies one operating currency. A MenuItem is unpriced, has one
selling price or has named options with explicit total prices. These states
are mutually exclusive. Equal totals are valid. Extras carry additional
amounts. Zero is explicit. An absent price never supplies an option price.
Require a configured currency for every amount.

The Menu update operation validates denomination against the Kitchen. Changing a
configured Kitchen currency is unavailable in the current native command.
Currency transitions and advanced pricing remain later product work. The
[Kitchen update command](../../packages/extensions/fireux-kitchens/entities/Kitchen/server/update.ts)
owns configuration validation. The Menu command validates MenuItem amounts.

## Publication and customer access

Misebox `/menus` offers a bounded public showcase. It checks up to 12 venues
with `identity.visible === true` and up to six explicitly published Menus
per venue. It returns at most 12 summary cards after customer projection
checks. Hiding a venue removes it from discovery without withdrawing its
published links. Drafts remain private.

[Misebox](../../projects/misebox/misebox-app/nuxt.config.ts) and the
[Ignition demo](../../projects/fireux/ignition-menu-demo/nuxt.config.ts)
declare private `runtimeConfig.fireux.publicMenuAppId`. The demo requires its
own explicit server binding. The [public endpoint](../../packages/extensions/fireux-kitchens/server/api/public-menu/%5Bid%5D/%5BmenuId%5D.get.ts)
requires it to match the running App ID. The [Menu reader](../../packages/extensions/fireux-kitchens/entities/Menu/server/public.ts)
checks active App admission through Core in the read transaction. Guests need
no user identity or Workspace membership.

A Menu starts private. Publish and Withdraw write `published`. Only an explicit
`true` enables the public route. The reader checks `public_menu_enabled` only
when `published` is absent on an unmigrated document. Publishing requires
a non-anonymous Kitchen operator, a populated Menu, resolvable Items and
currency for any prices. Withdraw a Menu before removing its last MenuItem.
The [guest projection](../../packages/extensions/fireux-kitchens/entities/Menu/server/public.ts)
returns only display fields and current MenuItem amounts for a published
native Menu. A private or unpublished Menu is unavailable at its guest link.
The guest link uses the Kitchen and Menu IDs and remains the same across
publication changes. Authenticated Kitchen management remains separate from that link.

Published Menus reflect saved changes on the next request. The
[customer page](../../projects/misebox/misebox-app/app/pages/menu/%5BkitchenId%5D/%5BmenuId%5D.vue)
uses a no-store response. The development emulator verifies the flow. Ordinary Menu actions use one
saved record, with no separate public version to maintain. A future publication
or release change must preserve the public projection boundary.

## Catalogue and Order dependency direction

Menu defines the offer. Service defines how a customer can access selected
Menus. Order owns the accepted purchase and fulfilment state. Keep these
responsibilities separate when adding the next capability. The [Menu and
Orders map](menu-ordering.md) and [fulfilment map](order-processing-kitchen-fulfilment.md)
route work on existing Order consumers.

KitchenItem `available` defaults to true. Only an explicit `false` marks all
its offerings **Sold out** in Menu Detail, preview and published Menus.
No MenuItem, section, price, option or extra changes when availability changes.
Submission must check current availability once ordering is in scope. The
[roadmap](../roadmaps/fireux-priorities.md#current-checkpoint) tracks what is
scheduled.

## Services Workspace boundary

Kitchen owns future Service configuration. Menu defines the offer. Services
follow Kitchen → Items → Menus and may select Menus for customer entrances
such as Collection or Delivery. The
[Service glossary](../../packages/extensions/fireux-kitchens/docs/menu-service-glossary.md)
records the product language. Browsing a published Menu is independent of
Services.

## Outstanding historical retirement

[Bären](../../projects/misebox/baeren-ringgenberg/app/pages/menu.vue) and
[La Tap](../../projects/misebox/la-tap-berne/app/components/LaTapBerne/MenuAccess.vue)
use a [published customer URL](../../packages/ecosystem/fireux-misebox/app/utils/publishedMenuLink.ts).
Configure the complete approved link with `NUXT_PUBLIC_MENU_URL`. Neither venue
discovers a Kitchen or publishes its own copy of the Menu.

[Friiites](../../projects/misebox/friiites/app/pages/index.vue) and Template One
still depend on the historical Menu payload. Reconcile that dependency and
the missing Kitchen flagship projection before retiring the legacy source.

## Verification

Use disposable data to prove the returning operator journey. Publish from
Studio, reopen in a later session and change one offering price. Verify the
original customer link shows the change, unrelated terms remain intact and
Item availability applies across Menus. Open the same editor in Workspace,
withdraw publication and confirm the link no longer exposes the Menu.
Check both entrances enforce the same Kitchen and Menu authority.
Verify retained consumers only when their registration, contracts or source change.
