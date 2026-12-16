<!-- docs/concepts/family-menu.md -->
# Menu family

Updated: 2026-12-16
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
| KitchenItem | Kitchen-owned Record with reusable Item identity and Kitchen context |
| Menu | Kitchen-scoped Entity that organizes offerings and owns its publication state |
| MenuItem | One commercial offering referencing a Kitchen Item |
| MenuSection | Heading with an ordered list of offering IDs |
| ItemOption | Named alternative with its complete selling price |
| ItemExtra | Optional addition with its incremental amount |
| Service | Customer access and serving context for selected Menus |
| Order | Customer commitment, with its own submission and fulfilment lifecycle |

KitchenItem can exist with no Menu. A Menu can exist with no Service or Orders.
Customer-facing presentation can reuse Core Item and the shared Misebox Detail.
The owner of the underlying Record retains data acquisition and authority.

## Agreed ownership and delivery direction

Complete the operator journey from bringing an existing Menu online through
daily maintenance and customer sharing before unrelated enrichment.

- Kitchen Item owns its name, description, one category (`food`, `drink` or
  `merchandise`), photography and future availability. It carries no Menu
  memberships, serving sizes, selling options or standard selling prices.
- Menu owns identity, presentation, publication, sections and commercial
  composition. Several offerings may use the same preparation, such as a
  tapa and a side. Each has its own name override, pricing and extras.
- Future Order lines capture the selected offering and quantity. Fulfilment
  coordinates delivery of that selection.

## Native Menu contract

[Menu](../../packages/extensions/fireux-kitchens/entities/Menu/shared/menu.model.ts)
lives at `kitchens/{kitchenId}/menus/{menuId}`. Its embedded `items` have stable
Menu-local IDs. Each `item_id` references a preparation in the same Kitchen.
A section owns its name, optional description and ordered `menuItemIds`.
An offering can appear once in each of several sections. Editing that offering
changes every appearance. Reordering one section changes only its list.

Unassigned is derived from active offerings with no section reference, in
Menu order. Removing a section keeps all offerings and other references.
Studio and the guest page use the same groups. They omit empty headings,
show Unassigned without a heading and exclude internal IDs from customer rows.

Food, Drinks and Merchandise select Items by `food`, `drink` and
`merchandise` respectively. Configured offerings come first. Each remaining
eligible Item contributes one implicit Unassigned offering in document ID order.
Its stable ID survives the first edit. An additional offering gets a new ID.
Moving implicit rows pins only the required prefix. A category change leaves
ineligible configurations and their section positions dormant until the Item
returns. A default retains at least one offering per qualifying Item.
Custom Menus select their own Items across categories.

Before using the new shape against existing placements, rehearse the transition
in [the emulator](../../tests/misebox.test.js). Retain the preimage and document
version, assign stable IDs and transfer each former `section_id` into the
corresponding ordered list. Review duplicate sources, dangling links and mixed
formats separately. Compare public output and verify rollback with a version
precondition. Hosted cutover requires separate approval.

Kitchen creation supplies the defaults. Collection and Detail independently
acquire Menus and share publication through the same update operation.
Collection needs no Detail request to publish or withdraw. Workspace supplies
the Kitchen scope. The
[update operation](../../packages/extensions/fireux-kitchens/entities/Menu/server/update.ts)
checks Kitchen authority in its transaction and resolves added Items from
that Kitchen. Existing stored metadata is preserved. The same transaction boundary covers publication.

The [Menu reader](../../packages/extensions/fireux-kitchens/entities/Menu/server/read.ts)
derives Item Detail's **Appears on** list from the acquired Item and one
Kitchen-scoped Menu query. Automatic membership follows category and manual
membership follows stored offerings. Profile links target an offering ID.
The Gallery counts each active offering once across all sections and reuses
category results for its labels. Empty Menus have none.

## Appearance and access

An optional Menu-owned `theme` sets background, foreground, accent and two
typefaces. Themes without an accent resolve the palette's default. The accent
highlights section headings and cover details. Covers, Studio previews and public pages resolve the same
[Menu defaults](../../packages/extensions/fireux-kitchens/entities/Menu/shared/theme.ts).
Kitchen appearance is independent. The server validates supported choices and
projects display fields only.

Kitchen operators can edit appearance through the authorised Menu transaction.
Default names remain protected. Publication eligibility applies independently
to every existing native Menu.

## Item offer denomination

Kitchen supplies one operating currency. An offering is unpriced, has one
selling price or has named options with explicit total prices. These states
are mutually exclusive. Equal totals are valid. Extras carry additional
amounts. Zero is explicit. An absent price never supplies an option price.
Require a configured currency for every amount.

The Menu update operation validates denomination against the Kitchen. Changing a
configured Kitchen currency is unavailable in the current native command.
Currency transitions and advanced pricing remain later product work. The
[Kitchen update command](../../packages/extensions/fireux-kitchens/entities/Kitchen/server/update.ts)
owns configuration validation. The Menu command validates offering amounts.

## Publication and customer access

A Menu starts private. Publish and Withdraw change `public_menu_enabled` on that
record. Only an explicit true enables the public route. Publishing requires
a non-anonymous Kitchen operator, a populated Menu, resolvable Items and
currency for any prices. Withdraw a custom Menu before removing its last offering.
A published default stays available at its URL even when reclassification
empties it. Saving an Item changes the public result on the next request. The [guest projection](../../packages/extensions/fireux-kitchens/entities/Menu/server/public.ts)
returns only display fields and current offering amounts for a published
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

The parked availability decision is KitchenItem `available` across all its
offerings. Selling out preserves Menu membership and configuration.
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

## Verification

Read the owning route and Menu command before changing record shape or
authority. Verify on disposable data that private Menus stay private,
authorized edits apply to the exact Kitchen and Menu, and the guest view
reflects saved offering prices and unpublishing. Verify retained consumers
only when their registration, contracts, or source change.
