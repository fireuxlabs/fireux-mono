<!-- packages/extensions/fireux-marketplace/README.md -->
# FireUX Marketplace

The [native Shop](entities/Shop/) belongs to the [Nuxt layer](nuxt.config.ts).
The configured reader selects published shops managed by the current App in `marketplace-stores`. Supplier owns the source catalogue. Shop reads only the Store document. MarketplaceOffer and MarketplaceOrder have been retired from source.

[Draft creation](entities/Shop/server/create.ts) reserves the slug with a
single document create. [Edits](entities/Shop/server/update.ts) verify the
managing App and draft state transactionally. Only identity and image
fields are editable. A draft needs no locality, Team or fulfilment setup.
[POST and PATCH](server/api/shop/) require the Auth and Firestore emulators
and an active App. Both verify the AppUser’s `admin` or `dev` role inside the
transaction. Hosted authoring returns HTTP 503.

For historical commerce contracts see the [Marketplace map](../../../docs/concepts/marketplace.md).

Start at the [module entry](src/module.ts) and check the consuming App for enabled behavior.
