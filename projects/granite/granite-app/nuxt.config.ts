// projects/granite/granite-app/nuxt.config.ts
import { ecosystemId, firebase, firebaseClient } from './firebase.config'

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
  ],

  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    firebase,
    fireux: {
      ecosystemId,
      workspace: { appId, type: 'portfolio', canCreate: true },
    },
    public: {
      fireux: { appId },
      firebaseClient,
    },
  },
})
