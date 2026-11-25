export default defineNuxtConfig({
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    firebase: {
      projectId: '',
      databaseId: '',
    },
    fireux: {
      ecosystemId: 'misebox',
    },
    public: {
      fireux: {
        appId: 'misebox-app',
      },
    },
  },
})
