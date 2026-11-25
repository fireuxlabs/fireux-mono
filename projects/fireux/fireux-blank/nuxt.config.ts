export default defineNuxtConfig({
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    appRead: {
      projectId: '',
      databaseId: '',
    },
    public: {
      fireux: {
        appId: 'fireux-blank',
        ecosystemId: 'fireux',
      },
      firebase: {
        apiKey: '',
        appId: '',
        projectId: '',
        databaseId: '',
        emulatorHost: '',
        emulatorPort: '',
      },
    },
  },
})
