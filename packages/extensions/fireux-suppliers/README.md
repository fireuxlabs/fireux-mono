# FireUX Suppliers

Suppliers owns Supplier records and procurement capabilities. See the [Supplier map](../../../docs/concepts/suppliers.md).

The [Supplier Entity](entities/Supplier/) owns components, composables, server
operations and shared contracts. Pages and API handlers live under `app/pages/` and `server/api/`.
The [layer config](nuxt.config.ts) registers Supplier discovery.

Start at the [Nitro API entry points](server/api/) and check the consuming App for enabled behavior.
