# Menu and Orders boundary

Native Misebox serves published Menus independently of Services and Orders.
Development follows Kitchen → Items → Menus. The former guest Collection and
incoming Collection Order routes are retired. Saved Firestore records are
retained.

Menu defines the customer offer. A future Service will control access to
selected Menus. Order owns the accepted purchase and its fulfilment state.
See the [Menu family map](family-menu.md#catalogue-and-order-dependency-direction)
for the ownership boundaries.
