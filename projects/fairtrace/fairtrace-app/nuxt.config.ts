// projects/fairtrace/fairtrace-app/nuxt.config.ts
import { ecosystemId, firebase, firebaseClient } from './firebase.config'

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
    'fireux-agencies',
    'fireux-workspace',
  ],

  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    firebase,
    fireux: {
      ecosystemId,
      workspace: { appId, type: 'agency', canCreate: true },
    },
    public: {
      fireux: { appId },
      firebaseClient,
    },
  },
})
