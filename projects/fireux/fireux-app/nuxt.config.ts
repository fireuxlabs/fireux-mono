// projects/fireux/fireux-app/nuxt.config.ts
import { fileURLToPath } from 'node:url'
import { firebase, firebaseClient } from './firebase.config'

const appUserFields = fileURLToPath(new URL('./entities/AppUser/server/app-user.fields.ts', import.meta.url))

export default defineNuxtConfig({
  app: {
    head: { link: [{ rel: 'icon', href: '/img/app/favicon.ico' }] },
  },
  extends: ['../../../packages/extensions/fireux-docs/library', 'fireux-core/layer', 'fireux-projects/layer', 'fireux-workspace/layer'],
  alias: {
    '#app-user-fields': appUserFields,
  },
  typescript: {
    serverTsConfig: {
      compilerOptions: { paths: { '#app-user-fields': [appUserFields] } },
    },
  },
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
