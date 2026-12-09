// packages/extensions/fireux-projects/nuxt.config.ts
import { fileURLToPath } from 'node:url'

const entityPath = (path: string) => fileURLToPath(new URL(`./entities/${path}`, import.meta.url))

export default defineNuxtConfig({
  components: [{ path: entityPath('Project/components'), prefix: 'Project' }],
  imports: {
    dirs: [entityPath('*/composables')],
  },
  typescript: {
    appTsConfig: {
      include: [entityPath('*/components/**/*'), entityPath('*/composables/**/*')],
    },
    serverTsConfig: { include: [entityPath('*/server/**/*')] },
  },
})
