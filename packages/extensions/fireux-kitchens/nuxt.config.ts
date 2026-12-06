export default defineNuxtConfig({
  components: [
    'components',
    { path: 'Kitchen/components', prefix: 'Kitchen' },
    { path: 'Kitchen/records/Item/components', prefix: 'KitchenItem' },
    { path: 'Kitchen/records/Service/components', prefix: 'KitchenService' },
    { path: 'Menu/components', prefix: 'KitchenMenu' },
  ],
  imports: {
    dirs: ['Kitchen/composables', 'Menu/composables', 'Order/composables'],
  },
  runtimeConfig: {
    public: { kitchenItemEmulatorDatabase: '' },
    kitchen: {
      scope: 'owned',
      id: '',
    },
  },
})
