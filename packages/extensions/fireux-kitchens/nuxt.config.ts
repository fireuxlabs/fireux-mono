// packages/extensions/fireux-kitchens/nuxt.config.ts
export default defineNuxtConfig({
  srcDir: 'app',
  // Avoid a Vite reload mid-import when the lazy document reader first opens.
  vite: {
    optimizeDeps: { include: ['fireux-kitchens > pdfjs-dist', 'fireux-kitchens > tesseract.js'] },
  },
  nitro: {
    publicAssets: [{
      dir: import.meta.dirname + '/node_modules/@tesseract.js-data/eng/4.0.0_best_int',
      baseURL: '/menu-reader',
    }],
  },
  css: [import.meta.dirname + '/app/assets/styles/workspace.css'],
  components: [
    { path: '../entities/Kitchen/components', prefix: 'Kitchen' },
    { path: '../entities/Item/components', prefix: 'KitchenItem' },
    { path: '../entities/Recipe/components', prefix: 'Recipe' },
    { path: '../entities/Ingredient/components', prefix: 'Ingredient' },
    { path: '../entities/Kitchen/records/Shift/components', prefix: 'KitchenShift' },
    { path: '../entities/Menu/components', prefix: 'KitchenMenu' },
  ],
  imports: { dirs: ['../entities/**/composables'] },
  typescript: {
    appTsConfig: {
      include: [
        import.meta.dirname + '/entities/**/client/**/*',
        import.meta.dirname + '/entities/**/components/**/*',
        import.meta.dirname + '/entities/**/composables/**/*',
      ],
    },
    serverTsConfig: { include: [import.meta.dirname + '/entities/**/server/**/*'] },
    sharedTsConfig: { include: [import.meta.dirname + '/entities/**/shared/**/*'] },
  },
})
