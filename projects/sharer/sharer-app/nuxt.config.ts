// projects/sharer/sharer-app/nuxt.config.ts
import { metaContent } from './app/meta'

const appId = metaContent.app.id

export default defineNuxtConfig({
  extends: ['fireux-sharer/nuxt'],
  ui: { fonts: false },
  app: {
    head: {
      title: metaContent.app.name,
      link: [{ rel: 'icon', href: '/img/app/favicon.ico' }],
      meta: [{ name: 'robots', content: 'noindex' }],
    },
  },
  runtimeConfig: {
    fireux: { shareProfileAppId: appId },
    public: { fireux: { appId, role: 'global' } },
  },
})
