// projects/slap/interlaken-bike-tours/nuxt.config.ts
export default defineNuxtConfig({
  extends: ['fireux-slap/nuxt'],
  runtimeConfig: {
    firebase: { projectId: '', databaseId: '', apiKey: '', authDomain: '' },
    public: {
      localBooking: process.env.BOOKINGS_LOCAL_TEST === 'true',
      fireux: {
        appId: 'interlaken-bike-tours',
        role: 'tenant',
        contactEmail: 'info@interlakenbiketours.com',
      },
    },
  },
  routeRules: {
    '/**': { headers: { 'X-Robots-Tag': 'noindex' } },
  },
  ui: { fonts: false },
  icon: {
    clientBundle: {
      icons: ['lucide:arrow-up-right', 'lucide:arrow-down-right'],
    },
  },
  app: {
    head: {
      meta: [{ name: 'robots', content: 'noindex' }],
      link: [
        {
          key: 'fireux-apple-touch-icon',
          rel: 'apple-touch-icon',
          sizes: '180x180',
          href: '/img/app/pwa/apple-touch-icon.png',
        },
        {
          rel: 'icon',
          href: '/img/app/favicon.ico',
        },
      ],
    },
  },
})
