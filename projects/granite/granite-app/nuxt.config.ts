// projects/granite/granite-app/nuxt.config.ts
const appId = 'granite-app'

export default defineNuxtConfig({
  app: {
    head: {
      title: 'Granite',
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
    },
  },

  extends: [
    'fireux-docs/library',
    'fireux-portfolios',
    'fireux-workspace',
    'fireux-granite/nuxt',
  ],

  runtimeConfig: {
    fireux: {
      workspace: { appId, type: 'portfolio', canCreate: true },
    },
    public: {
      fireux: { appId },
      firebaseClient: { appId: process.env.NUXT_FIREBASE_APP_ID ?? '', anonymous: true },
    },
  },
})
