// projects/misebox/baeren-ringgenberg/native/nuxt.config.ts
import { firebase, firebaseClient } from './firebase.config'

export default defineNuxtConfig({
  app: {
    head: { link: [{ rel: 'icon', href: '/img/app/favicon.ico' }] },
  },
  extends: ['fireux-core/layer', 'fireux-kitchens/layer', 'fireux-workspace/layer'],
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    firebase,
    fireux: { ecosystemId: 'misebox' },
    kitchen: { scope: 'designated', id: 'ChIJE-GP3-Kjj0cRzAv0WviwcsY' },
    public: {
      fireux: { appId: 'baeren-ringgenberg' },
      firebaseClient,
      profileConsent: {
        termsUrl: '',
        privacyUrl: '',
      },
    },
  },
})
