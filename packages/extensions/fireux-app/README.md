<!-- packages/extensions/fireux-app/README.md -->
# fireux-app

The [runtime layer](src/runtime/nuxt.config.ts) provides shared public
presentation. Bringli, Slap and Werkbox import the [pricing components](src/runtime/app/components/Pricing/)
and [pricing types](src/runtime/app/composables/pricing/usePricing.ts) directly.
Apps own their plans, copy and brand assets.

Use [native App configuration](../../../docs/concepts/app-config.md).
An App extends its Ecosystem and selects the additional layers it uses.
Importing pricing or landing components does not register modules or provision access.
