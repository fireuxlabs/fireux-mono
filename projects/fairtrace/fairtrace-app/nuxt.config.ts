import { ecosystemId, firebase, firebaseClient } from './firebase.config'

export default defineNuxtConfig({
  app: {
    head: {
      title: 'FairTrace',
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
    },
  },

  extends: [
    'fireux-docs/library',
    'fireux-core/layer',
    'fireux-agencies/layer',
    'fireux-workspace/layer',
  ],

  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    firebase,
    fireux: { ecosystemId },
    public: {
      fireux: { appId: 'fairtrace-app' },
      firebaseClient,
    },
  },
})
