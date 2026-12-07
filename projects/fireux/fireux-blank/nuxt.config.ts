export default defineNuxtConfig({
  extends: ['fireux-core/layer'],
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    firebase: {
      projectId: '',
      databaseId: '',
    },
    fireux: { ecosystemId: 'fireux' },
    public: {
      fireux: { appId: 'fireux-blank' },
    },
  },
})
