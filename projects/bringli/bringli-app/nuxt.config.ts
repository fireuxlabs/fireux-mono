// projects/bringli/bringli-app/nuxt.config.ts
export default defineNuxtConfig({
  extends: ['fireux-suppliers/layer', 'fireux-tasks/native', 'fireux-team', 'fireux-workspace', 'fireux-bringli/nuxt'],
  ui: { fonts: false },
  app: {
    head: {
      title: 'Bringli',
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
      meta: [{ name: 'robots', content: 'noindex' }],
    },
  },
  runtimeConfig: {
    public: {
      fireux: { appId: 'bringli-app', appName: 'Bringli', role: 'global', siteUrl: '' },
      firebaseClient: { appId: process.env.NUXT_FIREBASE_APP_ID ?? '', anonymous: false },
    },
  },
})
