# Holzworm

Holzworm is a standalone catalogue for wooden laser-engraving concepts in
Bern. The App owns the catalogue, landing presentation and enquiry guidance.
Published App identity comes from one native SSR read of `/api/app`. If the
record is unavailable, the site uses a generic home label and keeps the
catalogue accessible.

The App ID is `holzworm`, the private deployment scope is `fireux`, and the
historical named database is `holzworm`. These bindings are verified locally
against disposable fixtures. Live App records and deployment bindings require
separate verification. Set `NUXT_FIREBASE_DATABASE_ID=holzworm` and supply the
private project and emulator connection through the environment. The tracked
`env.defaults` only supplies the expected local demo project. See
[Core configuration](../../../packages/core/fireux-core/README.md#native-app-configuration).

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

The landing page explains what an enquiry needs and that ordering is
unavailable. It has no submission flow. The [asset record](docs/brand-assets.md)
documents the original catalogue and landing images.
