// projects/fireux/fireux-app/nuxt.config.ts
const appId = 'fireux-app'

export default defineNuxtConfig({
  app: {
    head: {
      title: 'FireUX',
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
    },
  },

  alias: { '#task-links': import.meta.dirname + '/task-links' },
  extends: [
    'fireux-docs/library',
    'fireux-businesses/layer',
    'fireux-projects',
    'fireux-tasks/native',
    'fireux-team',
    'fireux-workspace',
    'fireux-fireux/nuxt',
  ],

  runtimeConfig: {
    public: {
      fireux: { appId },
      firebaseClient: { appId: process.env.NUXT_FIREBASE_APP_ID ?? '', anonymous: true },
    },
  },
})
