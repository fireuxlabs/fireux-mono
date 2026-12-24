<!-- packages/extensions/fireux-kitchens/docs/menu-service-glossary.md -->
# Menu and service glossary

Updated: 2026-12-15
Role: Kitchen terminology

Parent: [Menu family](../../../../docs/concepts/family-menu.md). Related: [Product language](../../../../docs/concepts/product-language.md).

These terms describe the product direction for Services. Check the current
[Menu and Orders boundary](../../../../docs/concepts/menu-ordering.md)
for available customer and staff surfaces.

## Food and venue

| Term      | Meaning                                                                               |
| --------- | ------------------------------------------------------------------------------------- |
| Place     | Physical venue: name, address, branding and facilities.                               |
| Kitchen   | Food operation that owns its Item catalogue and supplies Menu scope.       |
| Item      | The Kitchen-scoped Entity for food, drink or merchandise. The operator catalogue is called Items. |
| Menu      | Organises the Kitchen’s customer offer. Owns offerings, sections and publication.      |
| Promotion | A discount or meal deal supplying promotional prices.                                 |
| Browse    | Explore menus without selecting how to receive food.                                  |
| Surface   | A screen that presents existing food and service choices.                             |

Use **dish** or **drink** in customer copy when it describes the food. In source
and architecture docs, use **Item** for the Kitchen-scoped Entity. The collection
is `items` and the route parameter is `itemId`. A **MenuItem** is an offering
that references a preparation by `item_id`. It may be unpriced, have a single
price or list named options at complete prices. Extras are incremental. See the [native contract and terminology review](../../../../docs/concepts/family-menu.md#native-menu-contract).

## Kitchen Services

| Term          | Meaning                                                                                                                           |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Services      | The Kitchen Workspace capability for configuring how and when customers can order across Menus.                                   |
| Service       | A way to serve customers that the operator can enable and configure, such as Collection or Delivery.                              |
| Service setup | An operator's configuration for a service, optionally presented under a name such as Picnic.                                      |
| `Offering`    | The internal name for a saved Kitchen-owned service setup. It carries availability, linked Menus, serving hours and interactions. |
| Interaction   | A saved rule for browsing or ordering within an Offering. A mixed setup can share menus and hours across several interactions.    |
| Serving times | When a service is available in the venue's local time.                                                                            |

Picnic is a named Collection setup with its own menus, collection hours and
next-day timing. Its saved identity and customer link survive changes to that
timing. “From tomorrow” uses the venue’s local calendar.
See the [Services Workspace boundary](../../../../docs/concepts/family-menu.md#services-workspace-boundary)
for ownership and current navigation.

## How food is received

| Term         | Meaning                                                                  |
| ------------ | ------------------------------------------------------------------------ |
| Eat in       | Eat at the venue.                                                        |
| Takeaway     | Take food away from the venue.                                           |
| Collection   | Arrange pickup online; customer wording for the online takeaway journey. |
| Delivery     | Receive food at an address.                                              |
| Room service | Receive food in a specified room through a dedicated entrance.           |

## How an order is taken

| Term                   | Meaning                                                                   |
| ---------------------- | ------------------------------------------------------------------------- |
| Bar / counter ordering | Staff take the customer's order at a counter.                             |
| Table service          | A server takes the order for a table.                                     |
| QR table ordering      | Customer orders through a link carrying the table number.                 |
| Kiosk ordering         | Customer uses a fixed venue device, choosing Eat in or Takeaway.          |
| Online ordering        | Customer uses their own device for Collection or Delivery.                |
| Staff POS              | Operator-facing device/channel; may support several ways of serving food. |

A **channel** describes how an order is taken. **Fulfilment** describes how the
customer receives it. A server can take a takeaway order. A kiosk can support
both Eat in and Takeaway.

## Timing

Serving windows nest: **Place → Kitchen → Service → Menu**. Kitchen hours
follow Place opening hours or fit within them. Each service follows Kitchen
hours or uses a narrower window. A regular interactive Menu is available
throughout its linked services unless its own times narrow that availability.
A reused Menu keeps its own schedule; each service limits it separately.
Changes to a parent window constrain effective availability without rewriting
the saved child schedules.
| Term                | Meaning                                                                                        |
| ------------------- | ---------------------------------------------------------------------------------------------- |
| As soon as possible | Next available preparation or fulfilment time.                                                 |
| Scheduled order     | Select a future collection or delivery time.                                                   |
| Pre-order           | Choose food in advance, such as before a visit or group event; explain the particular purpose. |
