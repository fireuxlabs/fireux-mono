// packages/core/fireux-core/nuxt.config.ts
import { globSync } from 'node:fs'
import { basename, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const entityPath = (path: string) => fileURLToPath(new URL(`./entities/${path}`, import.meta.url))
const entities = entityPath('')
// Register each component directory so its owner, rather than "components", prefixes the name.
const entityComponents = globSync('*/components/', { cwd: entities }).sort().map(directory => ({
  path: resolve(entities, directory),
  prefix: basename(dirname(directory)),
}))

export default defineNuxtConfig({
  components: ['components', ...entityComponents],
  imports: {
    dirs: [entityPath('*/composables')],
  },
  typescript: {
    appTsConfig: {
      include: [entityPath('*/components/**/*'), entityPath('*/composables/**/*')],
    },
    sharedTsConfig: { include: [entityPath('*/shared/**/*')] },
    serverTsConfig: { include: [entityPath('*/server/**/*')] },
  },
  css: [fileURLToPath(new URL('./app/assets/styles/main.css', import.meta.url))],
})
