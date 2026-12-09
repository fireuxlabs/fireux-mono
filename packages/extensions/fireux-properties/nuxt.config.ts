// packages/extensions/fireux-properties/nuxt.config.ts
import { fileURLToPath } from 'node:url'

const entityPath = (path: string) => fileURLToPath(new URL(`./entities/${path}`, import.meta.url))

export default defineNuxtConfig({
  components: [
    { path: entityPath('Portfolio/components'), prefix: 'Portfolio' },
    { path: entityPath('Property/components'), prefix: 'Property' },
  ],
  imports: {
    dirs: [entityPath('*/composables')],
  },
  typescript: {
    appTsConfig: {
      include: [entityPath('*/components/**/*'), entityPath('*/composables/**/*')],
    },
    sharedTsConfig: { include: [entityPath('*/shared/**/*')] },
    serverTsConfig: { include: [entityPath('*/server/**/*')] },
  },
})
