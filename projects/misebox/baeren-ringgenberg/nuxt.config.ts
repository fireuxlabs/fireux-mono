// projects/misebox/baeren-ringgenberg/nuxt.config.ts
import { metaContent } from './app/meta'

export default defineNuxtConfig({
  extends: ['fireux-misebox/nuxt'],
  css: ['~/assets/styles/main.css'],
  app: {
    head: {
      title: metaContent.app.name,
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
      meta: [{ name: 'robots', content: 'noindex' }],
    },
  },
  runtimeConfig: {
    public: {
      fireux: { appId: metaContent.app.id, role: 'tenant', siteUrl: 'https://baeren-ringgenberg.web.app' },
      menuUrl: '',
    },
  },
})
