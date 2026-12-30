<!-- packages/extensions/fireux-products/README.md -->
# FireUX Products

The native Product layer supplies a read-only public catalogue. Holzworm and Tenant
extend `fireux-products/layer` alongside `fireux-fireux/nuxt`.
[Yellow Velo](../../../projects/slap/yellow-velo/nuxt.config.ts) selects the
same Product layer with `fireux-slap/nuxt`. Its App owns the English shop,
category filter and detail presentation. Nitro discovers
`GET /api/product` and `GET /api/product/[id]`. Both use the
configured App's Firebase target and return only published Products with its
exact `source_app_id`. Each Product's ID comes from `products/{productId}`.

Concepts can appear in a published catalogue with a clear concept label.
Price is optional and displayed only with a supported currency. The native
catalogue exposes no editing or checkout. [Draft POST and PATCH](server/api/product/)
require the Auth and Firestore emulators. Each transaction verifies an active
App and an AppUser with role `admin` or `canManageProducts: true`.
Hosted authoring returns HTTP 503.
The layer discovers its
[Product components](entities/Product/components/) under the entity. They use
[useProduct().read() and read(id)](entities/Product/composables/useProduct.ts) with native `useFetch`. Both return the [ProductRead](entities/Product/shared/product.model.ts)
projection. App scope and publication status stay on the server.
The [reader](entities/Product/server/read.ts) uses one field list for
the filtered collection and the ordinary single-document read. The mapper
checks App scope and publication on both paths.

[Create](entities/Product/server/create.ts) saves a draft for the trusted App.
[Update](entities/Product/server/update.ts) checks the same App and draft
status inside the write transaction. Both return the ID, name, description,
kind and draft status. Publication, pricing and checkout are separate.

## Historical runtime

The historical module and `fireux-products/legacy-layer` remain available to
legacy App assembly. The following checkout and creation documentation applies
to that runtime only.

## Checkout boundary

- `product/server/integration/stripe/checkout.ts` is the shared trusted checkout
  command. The public route passes only catalogue input; App-owned workflows may
  supply their server-validated return path, metadata and provider idempotency key.
- Checkout creation validates the public Product scope and its active provider
  price before asking Stripe to create a session.
- H3's native encrypted, HttpOnly session cookie remembers up to ten checkouts
  started by the current browser, for one day. This is independent of App login.
- `/api/stripe/checkout-status` checks that browser proof and returns only Stripe
  session/payment status, without customer details or metadata.
- `/api/stripe/checkout-session` retains its operator/service authorization.
- `/products/success` verifies status; reaching it does not prove payment or
  delivery. This package does not currently persist or execute fulfilment.

Stripe requires the consuming App's existing `STRIPE_SECRET_KEY` and installed
Stripe SDK. Key rotation invalidates browser checkout recovery. Recovery from
another browser remains an operator task; there is no public session-ID lookup.
The configured `APP_DOMAIN` owns return URLs. No webhook or live payment setup
is implied by installing this module.

See [repository instructions](../../../AGENTS.md), the
[runtime package map](../../../docs/concepts/runtime-package.md), and the owning
source under `src/runtime/product` and `src/runtime/server/api/stripe`.
Verify the consuming App with native Nuxt typechecking.

Catalogue-only creation uses the same trusted Product command with an explicit
empty `priceInputs` array. It validates and creates the catalogue record atomically
without loading a payment provider. Non-empty prices retain the existing provider
reservation, retry and final catalogue/price transaction. A catalogue record is
not a payable offer until a provider price is deliberately configured.
