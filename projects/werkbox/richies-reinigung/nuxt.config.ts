// projects/werkbox/richies-reinigung/nuxt.config.ts
import { metaContent } from './app/meta'

export default defineNuxtConfig({
  extends: ['fireux-werkbox/nuxt'],
  app: {
    head: {
      title: metaContent.app.name,
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
    },
  },
  runtimeConfig: {
    public: {
      fireux: { appId: metaContent.app.id, role: 'tenant' },
    },
  },
})
