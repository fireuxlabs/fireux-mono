// packages/core/fireux-core/nuxt.config.ts
import { fileURLToPath } from 'node:url'

const entityPath = (path: string) => fileURLToPath(new URL(`./entities/${path}`, import.meta.url))

const componentOwners = ['App', 'AppUser', 'Ecosystem', 'Item', 'User']

export default defineNuxtConfig({
  components: [
    'components',
    ...componentOwners.map(owner => ({
      path: entityPath(`${owner}/components`),
      prefix: owner,
    })),
  ],
  imports: {
    dirs: [entityPath('*/composables')],
  },
  typescript: {
    appTsConfig: {
      include: [entityPath('*/components/**/*'), entityPath('*/composables/**/*')],
    },
    sharedTsConfig: { include: [entityPath('*/shared/**/*')] },
    serverTsConfig: { include: [entityPath('*/server/**/*')] },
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
