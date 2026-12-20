import { firebase, firebaseClient } from './firebase.config'

export default defineNuxtConfig({
  app: {
    head: {
      title: 'Granite',
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
    },
  },
  extends: ['fireux-core/layer', 'fireux-portfolios/layer', 'fireux-workspace/layer'],
  modules: ['@nuxt/ui'],
  ui: { fonts: false },
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    firebase,
    fireux: { ecosystemId: 'granite' },
    public: {
      fireux: { appId: 'granite-app' },
      firebaseClient,
    },
  },
})
