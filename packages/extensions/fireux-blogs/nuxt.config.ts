// packages/extensions/fireux-blogs/nuxt.config.ts
export default defineNuxtConfig({
  srcDir: 'app',
  components: [{ path: '../entities/BlogPost/components', prefix: 'BlogPost' }],
  imports: { dirs: ['../entities/**/composables'] },
  typescript: {
    appTsConfig: {
      include: [
        import.meta.dirname + '/entities/**/components/**/*',
        import.meta.dirname + '/entities/**/composables/**/*',
      ],
    },
    serverTsConfig: { include: [import.meta.dirname + '/entities/**/server/**/*'] },
  },
})
