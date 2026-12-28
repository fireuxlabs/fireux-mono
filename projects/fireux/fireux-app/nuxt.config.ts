// projects/fireux/fireux-app/nuxt.config.ts
const appId = 'fireux-app'

export default defineNuxtConfig({
  app: {
    head: {
      title: 'FireUX',
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
    },
  },

  extends: [
    'fireux-docs/library',
    'fireux-projects',
    'fireux-workspace',
    'fireux-fireux/nuxt',
  ],

  runtimeConfig: {
    fireux: {
      workspace: { appId, type: 'project', canCreate: true },
    },
    public: {
      fireux: { appId },
      firebaseClient: { appId: process.env.NUXT_FIREBASE_APP_ID ?? '', anonymous: true },
    },
  },
})
