import { fileURLToPath } from 'node:url'

export default defineNuxtConfig({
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
      fireux: {
        appId: '',
      },
    },
  },
})
