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
    'fireux-tasks/native',
    'fireux-team',
    'fireux-workspace',
    'fireux-granite/nuxt',
  ],

  runtimeConfig: {
    public: {
      fireux: { appId },
      firebaseClient: { appId: process.env.NUXT_FIREBASE_APP_ID ?? '', anonymous: true },
    },
  },
})
