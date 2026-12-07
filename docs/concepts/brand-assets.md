# Brand asset authority map

Updated: 2026-12-07
Ref: 2d514ec23
Role: map, not canon

## Artwork authority

The App or Ecosystem owns its approved brand assets. An Entity owns its
media fields and domain authorization. The App can compose those facts
with the shared [Wordmark](../../packages/core/fireux-core/entities/App/components/Wordmark.vue)
surface. A visual fallback does not grant write authority or replace the
canonical artwork.

Photographs, original logos, generated concepts, and restored client
assets can have distinct use and attribution constraints. Preserve their
provenance in the owning App asset record. See
[Holzworm artwork](../../projects/fireux/holzworm/docs/brand-assets.md)
and [Swiss Alpine Guides source records](../../projects/slap/swiss-alpine-guides/docs/content-sources.md)
for current examples.

## Local App assets

Each Nuxt App ships its own approved kit at these paths. The [configuration
guide](../../packages/extensions/fireux-docs/src/runtime/pages/docs/configuration.vue)
specifies the image dimensions.

```text
public/img/app/
├── logo.png
├── wordmark-light.png
├── wordmark-dark.png
├── favicon.ico
├── cover.png
├── thumbnail.png
└── pwa/
    ├── icon-192.png
    └── icon-512.png
```

Use lowercase names and reference the files directly. The wordmark suffix names
the surface it appears on. Declare the favicon through Nuxt head configuration
at `/img/app/favicon.ico`. Each App owns its `ui.colors` settings in
`app/app.config.ts` and any custom palette tokens in its stylesheet. Keep
distinct artwork originals with the App outside its public kit.

Run `pnpm check:assets` for the local files. Check the relevant page and colour
mode for the rendered artwork. Firestore media URLs and domain-owned assets
have their own owners.

Use [theming](theming.md) for shared composition, and
[Place and Kitchen media](place-kitchen-media.md) for domain source and
migration boundaries. Asset changes that affect a public surface should
be verified through that surface.
