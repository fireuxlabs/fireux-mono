export default defineNuxtConfig({
  srcDir: 'app',
  components: [{ path: '../entities/Portfolio/components', prefix: 'Portfolio' }],
  imports: { dirs: ['../entities/**/composables'] },
})
