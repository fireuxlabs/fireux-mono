# Misebox Workspace direction

- Agreed direction, 2026-11-30
- Native review baseline `d352d9b6f`
- Independent design input [Misebox Workspace proposal](https://github.com/fireuxlabs/fireux-mono/blob/2d514ec231f3897f3d79c996d48b47ff6b54cd12/docs/audits/2026-11-30-misebox-workspace-proposal.md)

## Product decisions

Menus define what the Kitchen offers. Services describe how customers access
those offers. Orders manage accepted commitments and their fulfilment.
Services has its own working area. Saved operational service configuration
and commercial Misebox offerings have distinct responsibilities. Menu Hosting
lets a Kitchen upload and publish an existing menu document and receive a link
and QR code. A Kitchen can adopt it independently of structured Items, structured
Menus, or the wider Workspace. Menu Express adds assisted preparation and
review as a separate offering.

Navigation connects work and reuses information across capabilities. It
supplies no data ownership, authorization, package boundary, or build order.
Only expose destinations with working functionality.

| Destination | Intended children or tools |
| --- | --- |
| Overview | Selected operation and entry to its working areas |
| Identity & Brand | Context, Operating Hours, Appearance, Website |
| Team | People, Responsibilities, Scheduling, Recruitment, Training |
| Menus | Items, Promotions, Publishing |
| Services | Menu Hosting, Website Menus, Collection, Delivery, Table Ordering, Kiosk Ordering, Room Service |
| Orders | Order Board, Order History, Fulfilment |
| Bookings | Reservations, Events, Availability |
| Prep & Production | Ingredients, Recipes, Preparations, Prep Plan, Stations, Batches |
| Stock & Purchasing | Stock, Suppliers, Purchase Orders, Deliveries, Waste |
| Food Safety | Due Checks, Records, Corrective Actions, Procedures, Traceability |
| Equipment | Equipment, Maintenance, Inspections |
| Finance | Transactions, Invoices, Expenses, Reconciliation |
| Reports | Sales, Service, Food Costs, Waste |
| Settings | Payments, Integrations, Access |

## Approved recovery sequence

The Shape capability map governs navigation. Items belongs under Menus.
Services and Orders are independent working areas. The sequence below governs
implementation. Domain authority stays with the owners of the data and commands.

1. **Workspace shell.** Wordmark, Kitchen switcher, User menu and navigation.
2. **Kitchen Overview.** Kitchen identity and entrances to available working areas.
3. **Items.** Reliable acquisition and detail, then creation and editing. Start
   by reproducing the [client-navigation failure](../handoffs/2026-12-02-layout-architecture-continuity.md#misebox-wordmark-follow-up).
4. **Menus.** Recover independent document hosting alongside structured menus,
   editing and publication.
5. **Services.** Customer access, channels and availability.
6. **Orders.** Intake, Order Board, fulfilment and history.
7. **Wider capabilities.** Recover the remaining Shape-approved working areas
   as operator needs justify them.

Review each increment before starting the next.

## Reconciliation

- **Independent discovery.** Trace identified separate work around maintaining
  accurate sellable information (`I07–I10`, `C14`, `P16`), taking orders and
  handing them off (`I21`, `C19–C20`, `P18–P20`), and routing accommodation
  requests (`I24`, `C22`, `P26`). The Dealer handoff traced the connections.
  The design proposal left Services under Fulfilment and suggested a shared
  Menus & Catalogue entrance. Misebox gives Services its own entrance,
  retains the familiar Menus label, and groups the board, history and
  fulfilment under Orders. The independent artifacts remain the record of
  what discovery produced. [Trace inventory](2026-11-29-food-beverage-discovery/trace.md)
  · [Dealer handoff](2026-11-29-food-beverage-discovery/dealer-handoff.md)
- **Historical Workspace.** The earlier Kitchen Workspace used Menus for
  Items, Promotions and Services, with published Menu records and staff
  Orders represented separately. Those workflows provide domain knowledge
  and familiar entry points. The new App gives Services a peer position and
  retains its own native routing and authorized read boundaries.
  [Historical Workspace at `e94ab7f51`](https://github.com/fireuxlabs/fireux-mono/tree/e94ab7f5163b958414c2ef746715099012757417/packages/extensions/fireux-kitchens/src/runtime/pages/workspace/kitchen)
  · [Item and service review](2026-11-29-misebox-item-and-service-review.md#service-dependencies)
- **Search Demand and practitioner judgment.** The saved study recorded
  English-language autocomplete observations for Switzerland in August 2026
  and separate, dated public offer and pricing observations. Terms such as
  “restaurant menu management,” “kitchen display system,” and “recipe
  costing” show recognizable language for Menus, Order Board, and Food Costs.
  The study gives cultural vocabulary and evidence of how vendors package
  work. Absolute search volume, commercial demand and willingness to pay
  remain unverified. The adopted names and grouping reflect Misebox product
  judgment alongside that evidence.
  [Historical Search Demand study](https://github.com/fireuxlabs/fireux-mono/tree/e94ab7f5163b958414c2ef746715099012757417/projects/misebox/misebox-app/app/search-demand)

## First native slice

| Working area | Available in this slice |
| --- | --- |
| Overview | Authorized Kitchen name and description at the selected Kitchen route. The La Tap entry remains `/workspace/`. |
| Menus | Recorded menu names, formats and publication states. Items remains reachable from Menus and retains its address. |
| Services | Saved configuration, number of linked menus and saved interaction states. The page links to Menus for review. |

The App uses the existing Workspace layout, Kitchen Detail, and the Kitchen
Item, Menu, and Service readers. This slice continues authorized read-only
inspection. Editing, publishing, ordering, payments and the other destinations
remain outside the slice. Enabled configuration alone establishes no service
availability.

Next, verify how the existing Menu data, publication states and saved service
associations support a read-only review of one menu and its channels. Decide
that exact data and authority contract before introducing publication controls
or an Order Board. [Native Misebox App](../../projects/misebox/misebox-app/README.md)
