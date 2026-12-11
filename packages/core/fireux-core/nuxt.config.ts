// packages/core/fireux-core/nuxt.config.ts
import { fileURLToPath } from 'node:url'

const entityPath = (path: string) => fileURLToPath(new URL(`./entities/${path}`, import.meta.url))

export default defineNuxtConfig({
  components: [
    'components',
    { path: entityPath('Ecosystem/components'), prefix: 'Ecosystem' },
    { path: entityPath('Item/components'), prefix: 'Item' },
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
  css: [fileURLToPath(new URL('./app/assets/styles/main.css', import.meta.url))],
})
