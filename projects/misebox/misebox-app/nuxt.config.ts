// projects/misebox/misebox-app/nuxt.config.ts
import { fileURLToPath } from 'node:url'
import { firebase, firebaseClient } from './firebase.config'

const appUserFields = fileURLToPath(new URL('./entities/AppUser/server/app-user.fields.ts', import.meta.url))

export default defineNuxtConfig({
  app: {
    head: { link: [{ rel: 'icon', href: '/img/app/favicon.ico' }] },
  },
  extends: ['../../../packages/extensions/fireux-docs/library', 'fireux-core/layer', 'fireux-kitchens/layer', 'fireux-workspace/layer'],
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
