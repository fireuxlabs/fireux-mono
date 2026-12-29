// projects/fireux/lifeguard-community/nuxt.config.ts
import { metaContent } from './app/meta'

export default defineNuxtConfig({
  extends: ['fireux-fireux/nuxt'],
  app: {
    head: {
      title: metaContent.app.name,
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
    },
  },
  routeRules: {
    '/member': { headers: { 'X-Robots-Tag': 'noindex', 'Cache-Control': 'private, no-store' } },
  },
  runtimeConfig: {
    firebase: { databaseId: 'lifeguard-community' },
    public: {
      fireux: { appId: metaContent.app.id, role: 'standalone' },
      firebaseClient: { appId: process.env.NUXT_FIREBASE_APP_ID ?? '', anonymous: false },
    },
  },
})
