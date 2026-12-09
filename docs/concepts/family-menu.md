# Menu family

Updated: 2026-12-06
Ref: f1f569535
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
| MenuItem | Menu-owned Record that references a KitchenItem and supplies its selling amount for this Menu |
| Service | Customer access and serving context for selected Menus |
| Order | Customer commitment, with its own submission and fulfilment lifecycle |

KitchenItem can exist with no Menu. A Menu can exist with no Service or Orders.
Customer-facing presentation can reuse Core Item and the shared Misebox Detail.
The owner of the underlying Record retains data acquisition and authority.

## Native Menu contract

[Menu](../../packages/extensions/fireux-kitchens/entities/Menu/shared/menu.model.ts)
lives at `kitchens/{kitchenId}/menus/{menuId}`.
[MenuItems](../../packages/extensions/fireux-kitchens/entities/Menu/shared/records/Item/item.model.ts)
are an ordered array in that document. This is a flat list today. A packet
carries the KitchenItem reference, display name, optional description and
image reference, and an optional selling amount. It can render without a
separate KitchenItem read per row. Removing a placement leaves the KitchenItem
intact. The same KitchenItem can appear on multiple Menus with different
prices.

The packet is the source for its current Menu display. The KitchenItem owns
canonical identity and culinary facts. Packet refresh after changes to
KitchenItem identity remains deferred. Preserve the MenuItem's price whenever
a presentation opens the related Item. The component study illustrates
selected Detail. The native customer surface currently presents the Menu
list.

`useMenu()` is the [primary Menu composable](../../packages/extensions/fireux-kitchens/entities/Menu/composables/useMenu.ts).
The App supplies the selected Kitchen or explicit route identity to the
protected Menu composable.
The [trusted Menu commands](../../packages/extensions/fireux-kitchens/entities/Menu/server/manage.ts)
verify the actor and Kitchen and operate on that Kitchen's native Menu.
Adding an Item resolves it from the same Kitchen. The [collection projection](../../packages/extensions/fireux-kitchens/entities/Menu/server/read.ts)
also supports read-only historical inspection.

## Item offer denomination

Kitchen supplies one operating currency. MenuItem stores its selling amount.
A draft can exist with unpriced placements before Kitchen currency is set. Set
a valid Kitchen currency before entering a price. Zero is a price. Clearing a
price restores the unpriced state. Existing KitchenItem amounts remain
readable as recorded history and supply no default selling price.

The native Menu editor derives denomination from the Kitchen. Changing a
configured Kitchen currency is unavailable in the current native command.
Currency transitions and advanced pricing remain later product work. The
[Kitchen update command](../../packages/extensions/fireux-kitchens/entities/Kitchen/server/update.ts)
owns configuration validation. The Menu command validates placement amounts.

## Publication and customer access

A Menu starts private. Publish and Unpublish change visibility on that same
record. The [guest projection](../../packages/extensions/fireux-kitchens/entities/Menu/server/public.ts)
returns only display fields and current placement amounts for a published
native Menu. A private or unpublished Menu is unavailable at its guest link.
The guest link uses the Kitchen and Menu IDs and remains the same across
publication changes. Owner-only management remains separate from that link.

Published Menus reflect saved changes live. The native customer page
[refreshes while visible](../../projects/misebox/misebox-app/app/pages/menu/%5BkitchenId%5D/%5BmenuId%5D.vue).
The development emulator verifies the flow. Ordinary Menu actions use one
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

Kitchen owns service configuration. The
[service glossary](../../packages/extensions/fireux-kitchens/docs/menu-service-glossary.md)
defines Service, Offering, interaction, and serving times.
Native [Collection setup](../../projects/misebox/misebox-app/README.md#collection-service)
stores same-Kitchen Menu links and enabled state in the Kitchen-owned
Offering. It exposes a web entrance for pickup. Timing and individual Order
details have separate responsibilities. Browsing a published Menu is
independent of Collection.

## Verification

Read the owning route and Menu command before changing record shape or
authority. Verify on disposable data that private Menus stay private,
authorized edits apply to the exact Kitchen and Menu, and the guest view
reflects saved placement prices and unpublishing. Verify retained consumers
only when their registration, contracts, or source change.
