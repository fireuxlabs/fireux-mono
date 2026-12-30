<!-- packages/extensions/fireux-marketplace/README.md -->
# FireUX Marketplace

The [native Shop](entities/Shop/) belongs to the [Nuxt layer](nuxt.config.ts).
The configured reader selects published shops managed by the current App in `marketplace-stores`. Supplier owns the source catalogue. Shop reads only the Store document. MarketplaceOffer and MarketplaceOrder have been retired from source.

For historical commerce contracts see the [Marketplace map](../../../docs/concepts/marketplace.md).

Start at the [module entry](src/module.ts) and check the consuming App for enabled behavior.
