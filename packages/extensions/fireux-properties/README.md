# FireUX Properties

Properties owns property identity and the registered management capability.

[Property](entities/Property/) and [Portfolio](entities/Portfolio/) each own
their components, composables, server operations and shared contracts. Pages and API handlers live under `app/pages/` and `server/api/`.
The [layer config](nuxt.config.ts) registers both Entities.

Start at the [Nitro API entry points](server/api/) and check the consuming App for enabled behavior.
