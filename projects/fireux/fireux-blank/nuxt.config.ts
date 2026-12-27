// projects/fireux/fireux-blank/nuxt.config.ts
export default defineNuxtConfig({
  app: {
    head: { link: [{ rel: 'icon', href: '/img/app/favicon.ico' }] },
  },
  extends: ['fireux-fireux/nuxt'],
  runtimeConfig: {
    firebase: {
      projectId: '',
      databaseId: '',
    },
    public: {
      fireux: { appId: 'fireux-blank' },
    },
  },
})
