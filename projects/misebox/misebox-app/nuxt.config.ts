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
      firebaseAuth: {
        apiKey: 'AIzaSyBkWm7VONGZRx74pg2vFbnFyDKjruEwg6M',
        authDomain: 'misebox-78f9c.firebaseapp.com',
        projectId: 'misebox-78f9c',
        emulatorUrl: '',
      },
      fireux: {
        appId: 'misebox-app',
      },
    },
  },
})
