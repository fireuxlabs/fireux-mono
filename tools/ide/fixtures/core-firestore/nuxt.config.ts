export default defineNuxtConfig({
  extends: ['../../../../packages/core/fireux-core'],
  devtools: { enabled: false },
  vite: { optimizeDeps: { include: ['firebase/app', 'firebase/auth', 'firebase/firestore', 'vuefire'] } },
  runtimeConfig: {
    firebase: {
      projectId: 'demo-fireux-foundation',
      emulatorProjectId: 'demo-fireux-foundation',
      databaseId: 'foundation',
    },
    public: {
      firebaseClient: {
        environment: 'emulator',
        projectId: 'demo-fireux-foundation',
        databaseId: 'foundation',
        apiKey: 'demo-key',
        firestoreEmulatorHost: '127.0.0.1:18754',
        emulatorUrl: 'http://127.0.0.1:19098',
      },
    },
  },
})
