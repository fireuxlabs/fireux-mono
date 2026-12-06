// tools/ide/fixtures/core-firestore/nuxt.config.ts
export default defineNuxtConfig({
  extends: ['../../../../packages/core/fireux-core'],
  modules: ['@nuxt/ui'],
  devtools: { enabled: false },
  vite: { optimizeDeps: { include: ['firebase/app', 'firebase/auth', 'firebase/firestore', 'vuefire'] } },
  runtimeConfig: {
    fireux: { ecosystemId: 'fireux' },
    firebase: {
      projectId: 'demo-fireux-foundation',
      emulatorProjectId: 'demo-fireux-foundation',
      databaseId: 'foundation',
    },
    public: {
      fireux: { appId: 'core-firestore-fixture' },
      fixtureFirebase: {
        projectId: 'demo-fireux-foundation',
        databaseId: 'foundation',
        apiKey: 'demo-key',
        firestoreEmulatorHost: '127.0.0.1:18754',
        emulatorUrl: 'http://127.0.0.1:19098',
      },
    },
  },
})
