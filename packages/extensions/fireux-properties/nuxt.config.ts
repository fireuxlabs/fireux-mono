export default defineNuxtConfig({
  srcDir: 'app',
  components: [{ path: '../entities/Property/components', prefix: 'Property' }],
  imports: { dirs: ['../entities/**/composables'] },
})
