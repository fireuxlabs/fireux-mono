// projects/fireux/sproochli/nuxt.config.ts
export default defineNuxtConfig({
  extends: ['fireux-fireux/nuxt'],
  ui: { fonts: false },
  app: {
    head: {
      title: 'Sproochli',
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
      meta: [{ name: 'robots', content: 'noindex' }],
    },
  },
  // Leave provider, AI and cache endpoints unregistered until their server identity is verified.
  nitro: { ignore: ['api/tools/**', 'api/translations/**'] },
  runtimeConfig: {
    firebase: { projectId: '', databaseId: '', apiKey: '', authDomain: '' },
    public: {
      fireux: { appId: 'sproochli', appName: 'Sproochli', role: 'standalone', siteUrl: '' },
    },
  },
})
