// packages/core/fireux-core/nuxt.config.ts
export default defineNuxtConfig({
  devtools: { enabled: false },
  runtimeConfig: {
    firebaseRead: { target: '', origins: [] as string[] },
  },
  modules: ['@nuxt/ui'],
  components: [
    import.meta.dirname + '/app/components',
    { path: '../entities/App/components', prefix: 'App' },
    { path: '../entities/User/components', prefix: 'User' },
    { path: '../entities/AppUser/components', prefix: 'AppUser' },
  ],
  imports: { dirs: ['../entities/*/composables'] },
  typescript: {
    appTsConfig: {
      include: [
        import.meta.dirname + '/entities/*/components/**/*',
        import.meta.dirname + '/entities/*/composables/**/*',
      ],
    },
    serverTsConfig: { include: [import.meta.dirname + '/entities/*/server/**/*'] },
  },
  css: [import.meta.dirname + '/app/assets/styles/main.css'],
})
