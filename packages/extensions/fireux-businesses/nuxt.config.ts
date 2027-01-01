// packages/extensions/fireux-businesses/nuxt.config.ts
const entity = import.meta.dirname + '/entities/Business'
const customer = import.meta.dirname + '/entities/Customer'
const enquiry = import.meta.dirname + '/entities/Enquiry'
const historicalPages = ['businesses/create.vue', 'businesses/learn-more.vue', 'businesses/*/edit.vue', 'dashboard/admin/businesses.vue']

export default defineNuxtConfig({
  srcDir: 'app',
  // Historical Place materialisation, administration and membership use retired runtime imports.
  ignore: historicalPages.map(page => '**/app/pages/' + page),
  nitro: { ignore: ['api/businesses/**', 'api/workspace/business/**'] },
  // Static Project routes take precedence over a dynamic /api/:workspace prefix.
  serverHandlers: (['customer', 'enquiry'] as const).flatMap(entity => {
    const collection = entity === 'customer' ? 'customers' : 'enquiries'
    const route = '/api/project/:id/' + collection
    const handler = import.meta.dirname + '/server/api/business/[id]/' + collection
    return [
      ...(['get', 'post'] as const).map(method => ({ route, method, handler: `${handler}/index.${method}.ts` })),
      ...(['get', 'patch', 'delete'] as const).map(method => ({
        route: `${route}/:${entity}Id`, method, handler: `${handler}/[${entity}Id].${method}.ts`,
      })),
    ]
  }),
  components: [
    { path: entity + '/components', prefix: 'Business', pattern: '{Cell,Collection,Detail,Pill,Workspace/Detail}.vue' },
    { path: customer + '/components', prefix: 'Customer' },
    { path: enquiry + '/components', prefix: 'Enquiry' },
  ],
  imports: { dirs: [entity + '/composables/*.ts', customer + '/composables/*.ts', enquiry + '/composables/*.ts'] },
  typescript: {
    appTsConfig: {
      include: [
        entity + '/components/Workspace/*.vue', entity + '/composables/*.ts',
        customer + '/components/*.vue', customer + '/composables/*.ts',
        enquiry + '/components/*.vue', enquiry + '/composables/*.ts',
      ],
      exclude: historicalPages.map(page => import.meta.dirname + '/app/pages/' + page),
    },
    sharedTsConfig: { include: [entity + '/shared/business.model.ts', customer + '/shared/customer.model.ts', enquiry + '/shared/*.ts'] },
    serverTsConfig: {
      include: [entity + '/server/*.ts', customer + '/server/*.ts', enquiry + '/server/*.ts'],
      exclude: [entity + '/server/workspace.ts', entity + '/server/mutation-targets.ts',
        import.meta.dirname + '/server/api/businesses', import.meta.dirname + '/server/api/workspace'],
    },
  },
})
