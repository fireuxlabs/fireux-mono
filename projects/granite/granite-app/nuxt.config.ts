import { ecosystemId, firebase, firebaseClient } from './firebase.config'

export default defineNuxtConfig({
  app: {
    head: {
      title: 'Granite',
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
    },
  },

  extends: [
    'fireux-docs/library',
    'fireux-core/layer',
    'fireux-portfolios/layer',
    'fireux-workspace/layer',
  ],

  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    firebase,
    fireux: { ecosystemId },
    public: {
      fireux: { appId: 'granite-app' },
      firebaseClient,
    },
  },
})
