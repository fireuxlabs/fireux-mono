// projects/fireux/go-qr/nuxt.config.ts
export default defineNuxtConfig({
  extends: ['fireux-fireux/nuxt'],
  ui: { fonts: false },
  app: {
    head: {
      title: 'Go QR',
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
      meta: [{ name: 'robots', content: 'noindex' }],
    },
  },
  // No slug, upload or remote tool routes until their provider admission is available.
  ignore: ['**/app/pages/doc/**', '**/app/pages/tools/**'],
  nitro: {
    ignore: ['api/docs/**', 'api/tools/**'],
    firebase: {
      gen: 2,
      nodeVersion: '22',
      serverFunctionName: 'goQr',
      httpsOptions: { region: 'europe-west1' },
    },
  },
  runtimeConfig: {
    firebase: { projectId: '', databaseId: '', apiKey: '', authDomain: '' },
    public: {
      fireux: { appId: 'go-qr', appName: 'Go QR', role: 'standalone', siteUrl: '' },
    },
  },
})
