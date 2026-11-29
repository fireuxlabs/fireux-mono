export default defineNuxtConfig({
  extends: ['fireux-core/layer', 'fireux-kitchens/layer', 'fireux-workspace/layer'],
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    fireux: { ecosystemId: 'misebox' },
    public: {
      fireux: { appId: 'misebox-app' },
      firebaseAuth: {
        apiKey: '',
        authDomain: '',
        projectId: '',
        emulatorUrl: '',
      },
      profileConsent: {
        termsUrl: '',
        privacyUrl: '',
      },
    },
  },
})
