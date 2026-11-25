export default defineNuxtConfig({
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    firebase: {
      projectId: '',
      databaseId: '',
    },
    fireux: {
      ecosystemId: 'fireux',
    },
    public: {
      fireux: {
        appId: 'fireux-blank',
      },
    },
  },
})
