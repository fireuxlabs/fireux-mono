export default defineNuxtConfig({
  components: [{ path: 'Project/components', prefix: 'Project' }],
  imports: {
    dirs: ['Project/composables'],
  },
})
