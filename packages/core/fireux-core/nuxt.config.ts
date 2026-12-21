export default defineNuxtConfig({
  components: ['components', { path: '../entities/Item/components', prefix: 'Item' }],
  typescript: {
    sharedTsConfig: { include: [import.meta.dirname + '/entities/*/shared/**/*'] },
    serverTsConfig: { include: [import.meta.dirname + '/entities/*/server/**/*'] },
  },
  css: [import.meta.dirname + '/app/assets/styles/main.css'],
})
