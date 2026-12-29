// packages/extensions/fireux-kitchens/customer/nuxt.config.ts
const root = import.meta.dirname + '/..'

export default defineNuxtConfig({
  components: [{
    path: root + '/entities/Menu/components',
    pattern: 'Customer.vue',
    prefix: 'KitchenMenu',
  }],
  serverHandlers: [
    { route: '/api/public-menu', method: 'get', handler: root + '/server/api/public-menu/index.get.ts' },
    { route: '/api/public-menu/:id/:menuId', method: 'get', handler: root + '/server/api/public-menu/[id]/[menuId].get.ts' },
  ],
})
