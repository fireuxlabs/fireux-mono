export default defineNuxtConfig({
  extends: ['fireux-core/layer', 'fireux-projects/layer', 'fireux-workspace/layer'],
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    fireux: { ecosystemId: 'fireux' },
    public: {
      fireux: { appId: 'fireux-app' },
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
