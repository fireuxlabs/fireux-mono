// packages/extensions/fireux-team/nuxt.config.ts
const member = import.meta.dirname + '/entities/TeamMember'

export default defineNuxtConfig({
  srcDir: 'app',
  components: [{ path: member + '/components', prefix: 'TeamMember' }],
  imports: { dirs: [member + '/composables/*.ts'] },
  typescript: {
    appTsConfig: { include: [member + '/components/*.vue', member + '/composables/*.ts'] },
    serverTsConfig: { include: [member + '/server/*.ts'] },
    sharedTsConfig: { include: [member + '/shared/*.ts'] },
  },
})
