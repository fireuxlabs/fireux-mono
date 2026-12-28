// packages/core/fireux-core/nuxt.config.ts
export default defineNuxtConfig({
  devtools: { enabled: false },
  modules: ['@nuxt/ui'],
  typescript: {
    serverTsConfig: { include: [import.meta.dirname + '/entities/*/server/**/*'] },
  },
  css: [import.meta.dirname + '/app/assets/styles/main.css'],
})
