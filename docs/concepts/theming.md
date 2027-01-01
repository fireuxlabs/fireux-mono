<!-- docs/concepts/theming.md -->
# Theming and branded presentation

Updated: 2026-12-06
Ref: 2d514ec23
Role: map, not canon

## Vocabulary and ownership

| Concern | Owner |
| --- | --- |
| Shared styles and component primitives | [Core](../../packages/core/fireux-core/README.md) and [Nuxt UI integration](nuxt-ui.md) |
| Brand artwork and provenance | [Asset owner](brand-assets.md) |
| App layout and branded composition | The consuming App |
| Venue or domain identity | The owning Entity and its authorized projection |

Core exposes the native [App Wordmark](../../packages/core/fireux-core/app/components/App/Wordmark.vue)
through the App contract. Apps compose it with Section and layout surfaces
where needed. Keep selection, access, and storage with their own owners.

## Current source

- [Core styles](../../packages/core/fireux-core/app/assets/styles/main.css)
  own the shared semantic presentation used by current native Apps.
- The [Misebox template context](../../packages/ecosystem/fireux-misebox/docs/ai/templates-context.md)
  owns the shared storefront presentation boundary.
- [FireUX](../../projects/fireux/fireux-app/README.md) and
  [Misebox](../../projects/misebox/misebox-app/README.md) own their rendered
  App compositions. Entity-owned media remains subject to its own rules.

Use [colour-mode guidance](color-mode.md) and the styling rule in
[AGENTS.md](../../AGENTS.md#composition-and-presentation). Verify the
affected App and viewport. Keep documented asset choices near their owner.
