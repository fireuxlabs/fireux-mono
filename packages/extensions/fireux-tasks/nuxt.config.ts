// packages/extensions/fireux-tasks/nuxt.config.ts
const task = import.meta.dirname + '/entities/Task'

export default defineNuxtConfig({
  srcDir: 'app',
  alias: { '#task-links': task + '/links' },
  components: [{ path: task + '/components', prefix: 'Task' }],
  imports: { dirs: [task + '/composables/*.ts'] },
  typescript: {
    appTsConfig: { include: [task + '/components/*.vue', task + '/composables/*.ts'] },
    serverTsConfig: { include: [task + '/server/*.ts'] },
    sharedTsConfig: { include: [task + '/shared/*.ts'] },
  },
})
