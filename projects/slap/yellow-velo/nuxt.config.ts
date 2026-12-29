// projects/slap/yellow-velo/nuxt.config.ts
import { metaContent } from './app/meta'

export default defineNuxtConfig({
  extends: ['fireux-slap/nuxt', 'fireux-products/layer'],
  ui: { fonts: false },
  app: {
    head: {
      title: metaContent.app.name,
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
    },
  },
  runtimeConfig: {
    // No default connection. The server requires the approved deployment binding.
    firebase: { projectId: '', databaseId: '', apiKey: '', authDomain: '' },
    public: { fireux: { appId: metaContent.app.id, role: 'tenant' } },
  },
})
