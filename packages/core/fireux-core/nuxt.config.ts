import { fileURLToPath } from 'node:url'

export default defineNuxtConfig({
  components: [
    'components',
    { path: 'App/components', prefix: 'App' },
    { path: 'Ecosystem/components', prefix: 'Ecosystem' },
    { path: 'Item/components', prefix: 'Item' },
    { path: 'User/components', prefix: 'User' },
  ],
  imports: {
    dirs: ['App/composables', 'Ecosystem/composables', 'User/composables'],
  },
  css: [fileURLToPath(new URL('./app/assets/styles/main.css', import.meta.url))],
  runtimeConfig: {
    firebase: {
      projectId: '',
      databaseId: '',
      emulatorProjectId: '',
      liveReads: false,
      developmentDatabase: false,
    },
    fireux: {
      ecosystemId: '',
    },
    public: {
      firebaseClient: {
        projectId: '',
        databaseId: '',
        apiKey: '',
        appId: '',
        authDomain: '',
        firestoreEmulatorHost: '',
        emulatorUrl: '',
        environment: '',
      },
      fireux: {
        appId: '',
      },
    },
  },
})
