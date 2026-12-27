# Michel AG Metallbau

Michel uses native Nuxt, Nuxt UI, `fireux-core` and
`fireux-products/layer`, following the [Holzworm reference](../holzworm/README.md).
Its existing App ID is `fireux-tenant`. The native target is a Standalone
catalogue. The App document supplies its role and application identity. The
[FireUX layer](../../../packages/ecosystem/fireux-fireux/nuxt.config.ts) supplies its existing Ecosystem scope.

The landing page keeps Michel's public company and contact information
and composes the public Product Collection.
`/products/[id]` uses the shared Product Detail. Products require published
records with `source_app_id: 'fireux-tenant'` in the App's configured database.

Run `pnpm --filter fireux-tenant dev` for local development on port 3005.
Supply the private Firebase target for authorized hosted reads as described in
[Core](../../../packages/core/fireux-core/README.md#native-app-configuration).
The App document uses the `standalone` role and `ecosystem_id: 'fireux'`.

The legacy tenant setup and join pages are preserved under [legacy](legacy/)
outside Nuxt discovery. Review any deployed usage of `/join` and
`/onboarding`, verify authoritative database and catalogue records, and review
the release gates before a production cutover.
