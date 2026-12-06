export default defineNuxtConfig({
  extends: ['fireux-core/layer', 'fireux-products/layer'],
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    firebase: {
      projectId: '',
      databaseId: '',
      liveReads: false,
    },
    fireux: { ecosystemId: 'fireux' },
    public: {
      fireux: { appId: 'fireux-tenant' },
    },
  },
})
