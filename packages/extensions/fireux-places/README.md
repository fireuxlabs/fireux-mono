<!-- packages/extensions/fireux-places/README.md -->
# FireUX Places

The [native Place](entities/Place/) belongs to the [Nuxt layer](nuxt.config.ts).
The configured reader projects venue identity from `places`. Search and onboarding belong to the historical module.

[Server edits](entities/Place/server/update.ts) accept name, short name, tagline
and description. Description maps to `about`. Blank optional text clears the
stored field. Creation still belongs to verified onboarding.

Places owns venue identity and its registered presentation. See [Place media ownership](../../../docs/concepts/place-kitchen-media.md).

Start at the [Places configuration](src/config/module/places-config.ts) and check the consuming App for enabled behavior.
