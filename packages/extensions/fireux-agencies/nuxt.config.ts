import { fileURLToPath } from 'node:url'

const agency = (path: string) => fileURLToPath(new URL(`./entities/Agency/${path}`, import.meta.url))

export default defineNuxtConfig({
  srcDir: 'app',
  components: [{ path: agency('components'), prefix: 'Agency' }],
  imports: { dirs: [agency('composables')] },
  typescript: {
    appTsConfig: { include: [agency('components/**/*'), agency('composables/**/*')] },
    serverTsConfig: { include: [agency('server/**/*')] },
  },
})
