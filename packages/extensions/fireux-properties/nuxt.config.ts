import { fileURLToPath } from 'node:url'

const property = (path: string) => fileURLToPath(new URL(`./entities/Property/${path}`, import.meta.url))

export default defineNuxtConfig({
  srcDir: 'app',
  components: [{ path: property('components'), prefix: 'Property' }],
  imports: { dirs: [property('composables')] },
  typescript: {
    appTsConfig: { include: [property('components/**/*'), property('composables/**/*')] },
    serverTsConfig: { include: [property('server/**/*')] },
  },
})
