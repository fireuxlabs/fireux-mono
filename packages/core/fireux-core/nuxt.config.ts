// packages/core/fireux-core/nuxt.config.ts
import { fileURLToPath } from 'node:url'

const entityPath = (path: string) => fileURLToPath(new URL(`./entities/${path}`, import.meta.url))

export default defineNuxtConfig({
  components: [
    'components',
    { path: entityPath('App/components'), prefix: 'App' },
    { path: entityPath('AppUser/components'), prefix: 'AppUser' },
    { path: entityPath('Ecosystem/components'), prefix: 'Ecosystem' },
    { path: entityPath('Item/components'), prefix: 'Item' },
    { path: entityPath('User/components'), prefix: 'User' },
  ],
  imports: {
    dirs: [
      entityPath('App/composables'),
      entityPath('Ecosystem/composables'),
      entityPath('User/composables'),
      entityPath('AppUser/composables'),
    ],
  },
  typescript: {
    appTsConfig: {
      include: [
        entityPath('App/components/**/*'),
        entityPath('App/composables/**/*'),
        entityPath('AppUser/components/**/*'),
        entityPath('AppUser/composables/**/*'),
        entityPath('Ecosystem/components/**/*'),
        entityPath('Ecosystem/composables/**/*'),
        entityPath('Item/components/**/*'),
        entityPath('User/components/**/*'),
        entityPath('User/composables/**/*'),
      ],
    },
    sharedTsConfig: {
      include: [entityPath('Item/shared/**/*'), entityPath('User/shared/**/*')],
    },
    serverTsConfig: {
      include: [
        entityPath('App/server/**/*'),
        entityPath('AppUser/server/**/*'),
        entityPath('Ecosystem/server/**/*'),
        entityPath('User/server/**/*'),
      ],
    },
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
