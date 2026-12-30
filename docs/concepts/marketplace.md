<!-- docs/concepts/marketplace.md -->
# Marketplace

## Purpose

Map the reusable multi-vendor marketplace family owned by
`packages/extensions/fireux-marketplace`. Current source, server handlers and
Firestore Rules remain authority.

## Classification and storage

[Shop](../../packages/extensions/fireux-marketplace/entities/Shop/)
is the native customer-facing Entity. Its reader selects published shops
managed by the configured App. Supplier owns source catalogue facts.
The [retirement](entities.md#deferred-ownership-and-retirement) removed
MarketplaceOffer and MarketplaceOrder from source. It left stored records
and their access controls in place.

- `marketplace-stores/{storeId}` holds Store identity and management.
  The reader uses the document ID and projects only Store fields.
- The historical Store Team roster lives at
  `marketplace-stores/{storeId}/team/{memberId}`.
- Supplier Items remain at `suppliers/{supplierId}/items/{supplierItemId}`.

## Historical Store operations

The older module keeps its own AppUser and linked Team checks. Directory
projections exclude child records, management and audit fields. The preview
projection additionally carries the publication state.

The remaining moderation actions approve or return a pending listing and
pause a published one. Resuming a paused Store and editing its fulfilment
methods depended on checks against published offers. Both actions remain
unavailable. Store creation still accepts fulfilment methods.

## Verification

Run `node --test tests/marketplace-client.test.js` for isolated client checks.
Verify the consuming Interlaken Essen App with its generated Nuxt types and
build. The package exports source. The public preview excludes seller and
account routes. Verify server access independently before enabling them.
When Rules change, render the Misebox artifact, run the official compile
and adversarial checks, and apply the Security Rules auditor before deployment.

## Client transport boundary

[Marketplace reads](../../packages/extensions/fireux-marketplace/src/runtime/marketplace-store/composables/useMarketplaceClient.ts)
use public fetches for directory and store details. For private reads the
App passes Core's `useFirebaseFetch` during setup. Components consume the
reactive result and refresh the affected resource after a successful write.

[Marketplace commands](../../packages/extensions/fireux-marketplace/src/runtime/marketplace-store/composables/useMarketplaceCommands.ts)
snapshot input, send it through Core's authenticated transport and verify
the returned record and Store identity. Account, App, page and selection
changes invalidate outstanding actions. Cancellation cannot undo a committed
write. Only the trusted server determines membership and permitted operations.

## Boundaries

The first implementation deliberately excludes online payment, commission,
stock automation, delivery pricing/routing, reviews, chat and global catalogue
identity. `fireux-products`, Supplier and KitchenOrder remain separate
families.

See the [Supplier boundary](suppliers.md#marketplace-boundary) for catalogue ownership.
