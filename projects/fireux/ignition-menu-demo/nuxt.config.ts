// projects/fireux/ignition-menu-demo/nuxt.config.ts
import { metaContent } from './app/meta'

const appId = metaContent.app.id

export default defineNuxtConfig({
  extends: ['fireux-kitchens/customer', 'fireux-fireux/nuxt'],
  app: {
    head: {
      title: metaContent.app.name,
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
      meta: [{ name: 'robots', content: 'noindex' }],
    },
  },
  routeRules: { '/**': { headers: { 'X-Robots-Tag': 'noindex', 'Cache-Control': 'no-store' } } },
  runtimeConfig: {
    firebase: { projectId: '', databaseId: '' },
    fireux: { publicMenuAppId: appId },
    public: { fireux: { appId } },
  },
})
