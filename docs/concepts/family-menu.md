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
| MenuItem | Embedded Menu data referencing a Kitchen Item with an optional selling price |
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
- Menu owns identity, sections, presentation, publication, placement order
  and commercial composition. Default membership follows Item category.
  Custom Menus select Items independently across categories.
- Each placement owns the Item reference, section association, selling price
  and future named options (`ItemOption`) with individual prices. A single price remains
  sufficient. For example, a Feldschlösschen placement could offer 3 dl at 4
  and 5 dl at 6, with different sizes and prices on another Menu.
- Future Order lines capture the selected offering and quantity. Fulfilment
  coordinates delivery of that selection.

Named options and availability are design
decisions for later implementation. The current contract follows below.

## Native Menu contract

[Menu](../../packages/extensions/fireux-kitchens/entities/Menu/shared/menu.model.ts)
lives at `kitchens/{kitchenId}/menus/{menuId}`. It stores its name, description
and ordered placements. Optional ordered `sections` contain an ID and name each.
A placement carries its Kitchen Item ID, optional `section_id` and optional
selling price. Within each section the placement array determines order.
Unassigned follows named sections. Removing a section clears its references,
including dormant ones. Preview and public reads omit empty headings and
show unassigned Items without a heading. Both resolve Item content by the
placement's Item ID, keeping prices and section headings with their placements.
Internal IDs stay out of customer responses.
Removing a placement leaves the Item intact. The same Item can appear on
multiple Menus at different prices.

The native contract calls this embedded relationship `MenuItem`.
Its position in `Menu.items` determines stored order. It has no separate
document or acquisition. The MenuItem documentation illustrates this relationship. See [Entity classification](entities.md#kitchen-owned-menu-identity).

Food, Drinks and Merchandise select Items by `food`, `drink` and
`merchandise` respectively. Uncategorised Items do not qualify. The stored
array records order and pricing for defaults. Matching configured rows appear
first. Remaining matches follow in Firestore document ID order
without a price. Pricing an unconfigured Item appends just that row to the
configured group. Clearing its price retains its position. Moving an Item
stores the order through the affected positions. Changing category hides a
row without deleting its configuration. Returning restores it. Manual addition and removal belong only to existing custom Menus.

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
membership follows placement. The Gallery reuses category results for its
labels. Empty Menus have none.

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

Kitchen supplies one operating currency. Each priced placement stores its selling amount.
A draft can exist with unpriced placements before Kitchen currency is set. Set
a valid Kitchen currency before entering a price. Zero is a price. Clearing a
price restores the unpriced state. Existing KitchenItem amounts remain
readable as recorded history and supply no default selling price.

The Menu update operation validates denomination against the Kitchen. Changing a
configured Kitchen currency is unavailable in the current native command.
Currency transitions and advanced pricing remain later product work. The
[Kitchen update command](../../packages/extensions/fireux-kitchens/entities/Kitchen/server/update.ts)
owns configuration validation. The Menu command validates placement amounts.

## Publication and customer access

A Menu starts private. Publish and Withdraw change `public_menu_enabled` on that
record. Only an explicit true enables the public route. Publishing requires
a non-anonymous Kitchen operator, a populated Menu, resolvable Items and
currency for any prices. Withdraw a custom Menu before removing its last placement.
A published default stays available at its URL even when reclassification
empties it. Saving an Item changes the public result on the next request. The [guest projection](../../packages/extensions/fireux-kitchens/entities/Menu/server/public.ts)
returns only display fields and current placement amounts for a published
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
placements. Menu placements remain present when the Item is sold out.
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
reflects saved placement prices and unpublishing. Verify retained consumers
only when their registration, contracts, or source change.
