// projects/misebox/baeren-ringgenberg/native/nuxt.config.ts
export default defineNuxtConfig({
  srcDir: 'preview',
  app: {
    head: { link: [{ rel: 'icon', href: '/img/app/favicon.ico' }] },
  },
  modules: ['@nuxt/ui'],
  css: ['~~/app/assets/css/main.css'],
})
