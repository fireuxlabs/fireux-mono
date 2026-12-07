// projects/fireux/fireux-app/nuxt.config.ts
import { firebase, firebaseClient } from './firebase.config'

export default defineNuxtConfig({
  app: {
    head: { link: [{ rel: 'icon', href: '/img/app/favicon.ico' }] },
  },
  extends: ['../../../packages/extensions/fireux-docs/library', 'fireux-core/layer', 'fireux-projects/layer', 'fireux-workspace/layer'],
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    firebase,
    fireux: { ecosystemId: 'fireux' },
    public: {
      fireux: { appId: 'fireux-app' },
      firebaseClient,
      profileConsent: {
        termsUrl: '',
        privacyUrl: '',
      },
    },
  },
})
