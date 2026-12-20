export default defineNuxtConfig({
  srcDir: 'app',
  components: [{ path: '../entities/Agency/components', prefix: 'Agency' }],
  imports: { dirs: ['../entities/**/composables'] },
})
