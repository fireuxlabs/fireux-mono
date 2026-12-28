// projects/buenohost/buenohost-app/nuxt.config.ts
const appId = 'buenohost-app'

export default defineNuxtConfig({
  app: {
    head: {
      title: 'BuenoHost',
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
    },
  },

  extends: [
    'fireux-docs/library',
    'fireux-properties',
    'fireux-workspace',
    'fireux-buenohost/nuxt',
  ],

  runtimeConfig: {
    fireux: {
      workspace: { appId, type: 'property', canCreate: true },
    },
    public: {
      fireux: { appId },
      firebaseClient: { appId: process.env.NUXT_FIREBASE_APP_ID ?? '', anonymous: true },
    },
  },
})
