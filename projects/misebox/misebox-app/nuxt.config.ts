// projects/misebox/misebox-app/nuxt.config.ts
import { ecosystemId, firebase, firebaseClient } from './firebase.config'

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
  ],

  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    firebase,
    fireux: {
      ecosystemId,
      workspace: { appId, type: 'kitchen', canCreate: true },
      publicMenuAppId: appId,
    },
    public: {
      fireux: { appId },
      firebaseClient,
    },
  },
})
