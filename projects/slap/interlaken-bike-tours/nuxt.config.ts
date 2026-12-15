// projects/slap/interlaken-bike-tours/nuxt.config.ts
import { fileURLToPath } from 'node:url'

const bookings = new URL(import.meta.resolve('fireux-bookings/layer'))

export default defineNuxtConfig({
  modules: ['@nuxt/ui'],
  extends: [
    'fireux-core/layer',
    'fireux-slap/layer',
    'fireux-businesses/layer',
    'fireux-bookings/layer',
  ],
  components: [
    '~/components',
    { path: fileURLToPath(new URL('./components', bookings)), prefix: 'Bookings' },
  ],
  nitro: {
    imports: { dirs: [fileURLToPath(new URL('./server', bookings))] },
  },
  runtimeConfig: {
    fireux: { ecosystemId: 'slap' },
    public: {
      fireux: {
        appId: 'interlaken-bike-tours',
        role: 'tenant',
        contactEmail: 'info@interlakenbiketours.com',
        workspaceConfig: { business: { canCreate: true } },
        subscriptionCapacity: {
          business: { free: 1, pro: 1, business: null },
          'business.team': { free: 1, pro: 5, business: 50 },
        },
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
