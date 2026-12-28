// packages/extensions/fireux-docs/library/nuxt.config.ts
export default defineNuxtConfig({
  extends: ['..'],
  modules: [(_options, nuxt) => {
    nuxt.hook('pages:extend', (pages) => {
      if (nuxt.options.dev) return
      for (let index = pages.length - 1; index >= 0; index--) {
        const path = pages[index]?.path
        if (path === '/docs' || path === '/docs/components' || path?.startsWith('/docs/components/')) pages.splice(index, 1)
      }
    })
  }],
})
