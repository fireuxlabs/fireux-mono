export default defineNuxtConfig({
  components: [
    'components',
    { path: 'Kitchen/components', prefix: 'Kitchen' },
    { path: 'Kitchen/records/Item/components', prefix: 'KitchenItem' },
    { path: 'Menu/components', prefix: 'KitchenMenu' },
  ],
  imports: {
    dirs: ['Kitchen/composables', 'Kitchen/records/Item/composables'],
  },
  runtimeConfig: {
    public: { kitchenItemEmulatorDatabase: '' },
    kitchen: {
      scope: 'owned',
      id: '',
    },
  },
})
