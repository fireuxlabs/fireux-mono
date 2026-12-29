// projects/werkbox/werkbox-app/nuxt.config.ts
export default defineNuxtConfig({
  extends: ['fireux-werkbox/nuxt'],
  ui: { fonts: false },
  app: {
    head: {
      title: 'Werkbox',
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
      meta: [{ name: 'robots', content: 'noindex' }],
    },
  },
  runtimeConfig: {
    firebase: { projectId: '', databaseId: '', apiKey: '', authDomain: '' },
    public: {
      fireux: { appId: 'cleanbox-app', appName: 'Werkbox', role: 'global', siteUrl: '' },
    },
  },
})
