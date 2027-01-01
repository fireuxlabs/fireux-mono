// packages/extensions/fireux-suppliers/nuxt.config.ts
const entity = import.meta.dirname + '/entities/Supplier'

export default defineNuxtConfig({
  srcDir: 'app',
  // The old catalogue and management routes require the retired runtime.
  ignore: ['**/app/pages/suppliers/**', '**/app/pages/dashboard/admin/suppliers.vue'],
  nitro: { ignore: ['api/suppliers/**', 'api/workspace/supplier/**'] },
  components: [
    { path: entity + '/components', prefix: 'Supplier', pattern: '{Cell,Collection,Detail,Pill,Workspace/*}.vue' },
  ],
  imports: { dirs: [entity + '/composables/useSupplier{,Workspace}.ts'] },
  typescript: {
    appTsConfig: {
      include: [entity + '/components/*.vue', entity + '/components/Workspace/*.vue',
        entity + '/composables/useSupplier.ts', entity + '/composables/useSupplierWorkspace.ts'],
      exclude: [import.meta.dirname + '/app/pages'],
    },
    sharedTsConfig: { include: [entity + '/shared/supplier.model.ts'] },
    serverTsConfig: {
      include: ['create', 'read', 'update', 'delete', 'workspace'].map(file => entity + '/server/' + file + '.ts'),
      exclude: [import.meta.dirname + '/server/api/suppliers', import.meta.dirname + '/server/api/workspace'],
    },
  },
})
