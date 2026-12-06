export default defineNuxtConfig({
  extends: ['fireux-core/layer', 'fireux-kitchens/layer', 'fireux-workspace/layer'],
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    firebase: {
      projectId: '',
      databaseId: '',
      emulatorProjectId: '',
      liveReads: false,
    },
    fireux: { ecosystemId: 'misebox' },
    kitchen: { scope: 'designated', id: 'ChIJE-GP3-Kjj0cRzAv0WviwcsY' },
    public: {
      fireux: { appId: 'baeren-ringgenberg' },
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
