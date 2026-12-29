// projects/bringli/bringli-app/nuxt.config.ts
export default defineNuxtConfig({
  extends: ['fireux-bringli/nuxt'],
  ui: { fonts: false },
  app: {
    head: {
      title: 'Bringli',
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
      meta: [{ name: 'robots', content: 'noindex' }],
    },
  },
  runtimeConfig: {
    firebase: { projectId: '', databaseId: '', apiKey: '', authDomain: '' },
    public: {
      fireux: { appId: 'bringli-app', appName: 'Bringli', role: 'global', siteUrl: '' },
    },
  },
})
