export default defineNuxtConfig({
  app: {
    head: { link: [{ rel: 'icon', href: '/img/app/favicon.ico' }] },
  },
  extends: ['fireux-fireux/nuxt', 'fireux-products/layer'],
  runtimeConfig: {
    firebase: {
      projectId: '',
      databaseId: '',
    },
    public: {
      fireux: { appId: 'fireux-tenant' },
    },
  },
})
