// packages/extensions/fireux-kitchens/nuxt.config.ts
import { fileURLToPath } from 'node:url'

const entityPath = (path: string) => fileURLToPath(new URL(`./entities/${path}`, import.meta.url))

export default defineNuxtConfig({
  srcDir: 'app',
  components: [
    { path: entityPath('Kitchen/components'), prefix: 'Kitchen' },
    { path: entityPath('Kitchen/records/Item/components'), prefix: 'KitchenItem' },
    { path: entityPath('Kitchen/records/Shift/components'), prefix: 'KitchenShift' },
    { path: entityPath('Menu/components'), prefix: 'KitchenMenu' },
  ],
  imports: {
    dirs: [
      entityPath('*/composables'),
      entityPath('Kitchen/records/*/composables'),
    ],
  },
  typescript: {
    appTsConfig: {
      include: [
        entityPath('*/components/**/*'),
        entityPath('*/composables/**/*'),
        entityPath('Kitchen/records/*/components/**/*'),
        entityPath('Kitchen/records/*/composables/**/*'),
      ],
    },
    sharedTsConfig: {
      include: [entityPath('*/shared/**/*'), entityPath('Kitchen/records/*/shared/**/*')],
    },
    serverTsConfig: {
      include: [entityPath('*/server/**/*'), entityPath('Kitchen/records/*/server/**/*')],
    },
  },
  runtimeConfig: {
    kitchen: {
      scope: 'owned',
      id: '',
    },
  },
})
