import { fileURLToPath } from 'node:url'

const portfolio = (path: string) => fileURLToPath(new URL(`./entities/Portfolio/${path}`, import.meta.url))

export default defineNuxtConfig({
  srcDir: 'app',
  components: [{ path: portfolio('components'), prefix: 'Portfolio' }],
  imports: { dirs: [portfolio('composables')] },
  typescript: {
    appTsConfig: { include: [portfolio('components/**/*'), portfolio('composables/**/*')] },
    serverTsConfig: { include: [portfolio('server/**/*')] },
  },
})
