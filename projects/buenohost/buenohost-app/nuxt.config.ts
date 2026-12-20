import { ecosystemId, firebase, firebaseClient } from './firebase.config'

export default defineNuxtConfig({
  app: {
    head: {
      title: 'BuenoHost',
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
    },
  },

  extends: [
    'fireux-docs/library',
    'fireux-core/layer',
    'fireux-properties/layer',
    'fireux-workspace/layer',
  ],

  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    firebase,
    fireux: { ecosystemId },
    public: {
      fireux: { appId: 'buenohost-app' },
      firebaseClient,
    },
  },
})
