export default defineNuxtConfig({
  srcDir: 'app',
  components: [
    { path: '../entities/Kitchen/components', prefix: 'Kitchen' },
    { path: '../entities/Kitchen/records/Item/components', prefix: 'KitchenItem' },
    { path: '../entities/Kitchen/records/Shift/components', prefix: 'KitchenShift' },
    { path: '../entities/Menu/components', prefix: 'KitchenMenu' },
  ],
  imports: { dirs: ['../entities/**/composables'] },
  typescript: {
    sharedTsConfig: { include: [import.meta.dirname + '/entities/**/shared/**/*'] },
  },
})
