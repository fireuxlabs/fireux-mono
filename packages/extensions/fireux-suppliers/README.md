<!-- packages/extensions/fireux-suppliers/README.md -->
# FireUX Suppliers

The [native Supplier](entities/Supplier/) belongs to the [Nuxt layer](nuxt.config.ts).
Both [ordinary GETs](server/api/supplier/) use configured Core read admission.
The [reader](entities/Supplier/server/read.ts) requires an active, visible
Supplier identity, a valid Business and its first Place. It projects only
the Supplier ID, display name and description. Bringli’s [Workspace read](entities/Supplier/server/workspace.ts)
accepts the private Workspace shape, including contact fields, supply categories, service area and managed logo.
Historical directory documents cannot be edited as Workspace records. Historical catalogue and operator tools have separate contracts.

Suppliers owns Supplier records and procurement capabilities. See the [Supplier map](../../../docs/concepts/suppliers.md).

The [Supplier Entity](entities/Supplier/) owns components, composables, server
operations and shared contracts. Pages and API handlers live under `app/pages/` and `server/api/`.
The [layer config](nuxt.config.ts) registers Supplier discovery.

Start at the [Nitro API entry points](server/api/) and check the consuming App for enabled behavior.
