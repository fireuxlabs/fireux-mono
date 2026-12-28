// projects/misebox/misebox-app/nuxt.config.ts
const appId = 'misebox-app'

export default defineNuxtConfig({
  app: {
    head: {
      title: 'Misebox',
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
    },
  },

  extends: [
    'fireux-docs/library',
    'fireux-kitchens',
    'fireux-workspace',
    'fireux-misebox/nuxt',
  ],

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    fireux: {
      workspace: { appId, type: 'kitchen', canCreate: true },
      publicMenuAppId: appId,
    },
    public: {
      fireux: { appId },
      firebaseClient: { appId: process.env.NUXT_FIREBASE_APP_ID ?? '', anonymous: true },
    },
  },
})
