// projects/slap/slap-app/nuxt.config.ts
import { appMeta } from './app/meta'

export default defineNuxtConfig({
  extends: ['fireux-slap/nuxt'],
  ui: { fonts: false },
  app: {
    head: {
      title: appMeta.name,
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
      meta: [{ name: 'robots', content: 'noindex' }],
    },
  },
  runtimeConfig: {
    firebase: { projectId: '', databaseId: '', apiKey: '', authDomain: '' },
    public: {
      fireux: { appId: 'slap-app', appName: appMeta.name, role: 'global', siteUrl: '' },
    },
  },
})
