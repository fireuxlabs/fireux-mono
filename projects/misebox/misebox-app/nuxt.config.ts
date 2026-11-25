export default defineNuxtConfig({
  extends: ['fireux-core/layer'],
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    firebase: {
      emulatorProjectId: 'demo-misebox',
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
