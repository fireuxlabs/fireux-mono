// projects/fairtrace/fairtrace-app/nuxt.config.ts
const appId = 'fairtrace-app'

export default defineNuxtConfig({
  app: {
    head: {
      title: 'FairTrace',
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
    },
  },

  extends: [
    'fireux-docs/library',
    'fireux-clients',
    'fireux-workspace',
    'fireux-fairtrace/nuxt',
  ],

  runtimeConfig: {
    fireux: {
      workspace: { appId, type: 'client', canCreate: true },
    },
    public: {
      fireux: { appId },
      firebaseClient: { appId: process.env.NUXT_FIREBASE_APP_ID ?? '', anonymous: true },
    },
  },
})
