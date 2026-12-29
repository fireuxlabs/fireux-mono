// projects/buenohost/book-with-nats/nuxt.config.ts
import { metaContent } from './app/meta'

export default defineNuxtConfig({
  extends: ['fireux-buenohost/nuxt'],
  css: ['~/assets/styles/main.css'],
  app: {
    head: {
      title: metaContent.app.name,
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
    },
  },
  runtimeConfig: {
    public: {
      fireux: {
        appId: metaContent.app.id,
        role: 'tenant',
        siteUrl: 'https://book-with-nats-buenohost.web.app',
        workspaceConfig: { property: { canCreate: false } },
      },
    },
  },
})
