// projects/misebox/interlaken-essen/nuxt.config.ts
import { metaContent } from './app/meta'

export default defineNuxtConfig({
  extends: ['fireux-misebox/nuxt'],
  css: ['~/assets/styles/main.css'],
  // The category guide has no authenticated store, account or moderation provider.
  ignore: [
    '**/app/pages/admin/**',
    '**/app/pages/mis.vue',
    '**/app/pages/mis/**',
    '**/app/pages/marktplatz/*sellerId*.vue',
  ],
  nitro: {
    ignore: ['api/marketplace/**'],
    firebase: {
      gen: 2,
      nodeVersion: '22',
      serverFunctionName: 'interlakenEssen',
      httpsOptions: { region: 'europe-west6' },
    },
  },
  app: {
    head: {
      title: metaContent.app.name,
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
      meta: [{ name: 'robots', content: 'noindex' }],
    },
  },
  runtimeConfig: {
    public: {
      fireux: { appId: metaContent.app.id, role: 'tenant', siteUrl: 'https://interlaken-essen.misebox.app' },
    },
  },
})
