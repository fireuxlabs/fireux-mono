# Holzworm

Holzworm is a standalone catalogue for wooden laser-engraving concepts in
Bern. The landing page introduces the business and uses Core App Detail
to read its published identity from `/api/app/detail` during SSR.
It extends [the native Product layer](../../../packages/extensions/fireux-products/README.md)
to show the published catalogue on the home page and individual records at
`/products/{id}`. The [parked catalogue source](app/catalogue/index.vue) and
[concept data](app/content/catalogue.ts) retain the original content.

The App ID is `holzworm` and the private deployment scope is `fireux`.
The authoritative App document is `apps/holzworm` in the `holzworm` database
of Firebase project `fireux-2005`. For authorized live development reads, set
`NUXT_FIREBASE_PROJECT_ID=fireux-2005` and `NUXT_FIREBASE_DATABASE_ID=holzworm`.
The tracked `env.defaults` supplies the expected local demo project for
emulator use. See
[Core configuration](../../../packages/core/fireux-core/README.md#native-app-configuration).

For a disposable emulator catalogue, put selected concepts at
`products/{stable-slug}` in the configured emulator database. Use
`source_app_id: holzworm`, `status: published` and `kind: concept` for fixtures
intended for display. Omit price and currency when they are unconfirmed.
The tracked catalogue data is the source for names, descriptions, categories
and image paths. Moving those records into a live catalogue requires approval.

## Product literature

- Lasergravur aus Holz. Lasergravur auf Holz.
- Holzworm zeigt 20 Produktentwürfe für Anhänger, Schilder, Geschenke,
  Restaurant-QR und Holz-Visitenkarten.
- Material, Mass, Preis, Bestand und Produktionszeit werden vor einer
  Bestellung individuell bestätigt.
- Restaurant-QR-Produkte werden mit einem bereitgestellten QR-Code und Ziel
  abgestimmt.
- Lasergravur aus Holz in Bern: Anhänger, Schilder, Geschenke, Restaurant-QR und
  Holz-Visitenkarten.

The retained catalogue explains what an enquiry needs and has no submission
flow. The [asset record](docs/brand-assets.md) documents the original
catalogue and landing images.
