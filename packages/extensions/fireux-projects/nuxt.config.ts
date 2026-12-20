export default defineNuxtConfig({
  srcDir: 'app',
  components: [{ path: '../entities/Project/components', prefix: 'Project' }],
  imports: { dirs: ['../entities/**/composables'] },
})
