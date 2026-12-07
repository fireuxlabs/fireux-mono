export default defineNuxtConfig({
  app: {
    head: { link: [{ rel: 'icon', href: '/img/app/favicon.ico' }] },
  },
  extends: ['fireux-core/layer', 'fireux-products/layer'],
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    firebase: {
      projectId: '',
      databaseId: '',
    },
    fireux: { ecosystemId: 'fireux' },
    public: {
      fireux: { appId: 'fireux-tenant' },
    },
  },
})
