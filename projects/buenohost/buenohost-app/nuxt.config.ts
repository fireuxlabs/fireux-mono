import { firebase, firebaseClient } from './firebase.config'

export default defineNuxtConfig({
  app: {
    head: {
      title: 'BuenoHost',
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
    },
  },
  extends: ['fireux-core/layer', 'fireux-properties/layer', 'fireux-workspace/layer'],
  modules: ['@nuxt/ui'],
  ui: { fonts: false },
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    firebase,
    fireux: { ecosystemId: 'buenohost' },
    public: {
      fireux: { appId: 'buenohost' },
      firebaseClient,
    },
  },
})
