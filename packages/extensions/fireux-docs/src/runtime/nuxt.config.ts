import type { NuxtConfig } from '@nuxt/schema'
export default {
  srcDir: '.',
  serverDir: './server',
  components: [{ path: './components', prefix: 'Docs', pathPrefix: true }],
  dir: { pages: 'pages', layouts: 'layouts', middleware: 'middleware' },
} satisfies NuxtConfig
