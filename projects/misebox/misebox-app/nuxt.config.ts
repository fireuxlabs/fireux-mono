// projects/misebox/misebox-app/nuxt.config.ts
import { firebase, firebaseClient } from './firebase.config'

export default defineNuxtConfig({
  app: {
    head: { link: [{ rel: 'icon', href: '/img/app/favicon.ico' }] },
  },
  extends: ['../../../packages/extensions/fireux-docs/library', 'fireux-core/layer', 'fireux-kitchens/layer', 'fireux-workspace/layer'],
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    firebase,
    fireux: { ecosystemId: 'misebox' },
    public: {
      fireux: { appId: 'misebox-app' },
      firebaseClient,
      profileConsent: {
        termsUrl: 'https://misebox.app/legal/terms',
        privacyUrl: 'https://misebox.app/legal/privacy',
      },
    },
  },
})
