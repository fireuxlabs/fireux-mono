// projects/templates/fireux-template/nuxt.config.ts
import { metaContent } from './app/meta'

export default defineNuxtConfig({
  extends: ['fireux-fireux/nuxt'],
  ui: { fonts: false },
  app: {
    head: {
      title: metaContent.app.name,
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
      meta: [{ name: 'robots', content: 'noindex' }],
    },
  },
  runtimeConfig: {
    // A new App needs its own approved binding before it reads customer data.
    firebase: { projectId: '', databaseId: '' },
    public: { fireux: { appId: metaContent.app.id, role: 'tenant' } },
  },
})
