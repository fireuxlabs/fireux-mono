// projects/slap/swiss-alpine-guides/nuxt.config.ts
import { tourPages } from './app/content/tour-pages'
import { activities } from './app/content/activities'
import { informationPages } from './app/content/site-information'

export default defineNuxtConfig({
  extends: ['fireux-slap/nuxt'],
  runtimeConfig: {
    // This public preview has no Firebase binding or browser sign-in.
    firebase: { projectId: '', databaseId: '', apiKey: '', authDomain: '' },
    public: { fireux: { appId: 'swiss-alpine-guides' } },
  },
  app: {
    head: { meta: [{ name: 'robots', content: 'noindex' }] },
  },
  routeRules: {
    '/**': { headers: { 'X-Robots-Tag': 'noindex' } },
  },
  nitro: {
    prerender: {
      routes: [
        '/', '/activities', '/summer', '/winter', '/courses', '/contact',
        ...activities.map(item => item.path),
        ...Object.values(informationPages).map(page => page.path),
        ...tourPages.map(page => page.path),
      ],
    },
  },
})
