# Michel AG Metallbau

Michel uses native Nuxt, Nuxt UI, `fireux-core/layer` and
`fireux-products/layer`, following the [Holzworm reference](../holzworm/README.md).
Its existing App ID is `fireux-tenant`. The native target is a Standalone
catalogue. The App document supplies its role and application identity. The
historical FireUX ecosystem scope is still explicit in Nuxt configuration.

The landing page keeps Michel's public company and contact information
and composes Core App Detail and the public Product Collection.
`/products/[id]` uses the shared Product Detail. Products require published
records with `source_app_id: 'fireux-tenant'` in the App's configured database.

Run `pnpm --filter fireux-tenant dev` for local development on port 3005.
Set the private Firebase runtime values and loopback Firestore emulator host
as described in [Core](../../../packages/core/fireux-core/README.md).
Use disposable fixtures for App and Product records. The verified emulator App
document uses the `standalone` role and `ecosystem_id: 'fireux'`.

The legacy tenant setup and join pages are preserved under [legacy](legacy/)
outside Nuxt discovery. Review any deployed usage of `/join` and
`/onboarding`, verify authoritative database and catalogue records, and review
the existing release tooling before a production cutover.
