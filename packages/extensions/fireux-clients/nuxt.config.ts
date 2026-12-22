// packages/extensions/fireux-clients/nuxt.config.ts
export default defineNuxtConfig({
  srcDir: 'app',
  components: [{ path: '../entities/Client/components', prefix: 'Client' }],
  imports: { dirs: ['../entities/**/composables'] },
})
