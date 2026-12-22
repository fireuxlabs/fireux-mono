// projects/buenohost/buenohost-app/nuxt.config.ts
import { ecosystemId, firebase, firebaseClient } from './firebase.config'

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
  ],

  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    firebase,
    fireux: {
      ecosystemId,
      workspace: { appId, type: 'property', canCreate: true },
    },
    public: {
      fireux: { appId },
      firebaseClient,
    },
  },
})
