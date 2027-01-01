// projects/werkbox/werkbox-app/nuxt.config.ts
export default defineNuxtConfig({
  extends: ['fireux-agencies', 'fireux-tasks/native', 'fireux-team', 'fireux-workspace', 'fireux-werkbox/nuxt'],
  ui: { fonts: false },
  app: {
    head: {
      title: 'Werkbox',
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
      meta: [{ name: 'robots', content: 'noindex' }],
    },
  },
  runtimeConfig: {
    public: {
      fireux: { appId: 'cleanbox-app', appName: 'Werkbox', role: 'global', siteUrl: '' },
      firebaseClient: { appId: process.env.NUXT_FIREBASE_APP_ID ?? '', anonymous: false },
    },
  },
})
