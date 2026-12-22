// packages/core/fireux-core/nuxt.config.ts
export default defineNuxtConfig({
  typescript: {
    serverTsConfig: { include: [import.meta.dirname + '/entities/*/server/**/*'] },
  },
  css: [import.meta.dirname + '/app/assets/styles/main.css'],
})
