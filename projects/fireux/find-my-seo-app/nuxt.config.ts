// projects/fireux/find-my-seo-app/nuxt.config.ts
export default defineNuxtConfig({
  extends: ['fireux-fireux/nuxt'],
  ui: { fonts: false },
  app: {
    head: {
      title: 'Find My SEO',
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
      meta: [{ name: 'robots', content: 'noindex' }],
    },
  },
  runtimeConfig: {
    firebase: { projectId: '', databaseId: '', apiKey: '', authDomain: '' },
    public: {
      fireux: { appId: 'find-my-seo-app', appName: 'Find My SEO', role: 'standalone', siteUrl: '' },
    },
  },
})
