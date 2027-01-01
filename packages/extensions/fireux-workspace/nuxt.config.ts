// packages/extensions/fireux-workspace/nuxt.config.ts
export default defineNuxtConfig({
  css: [
    import.meta.dirname + '/app/assets/styles/workspace.scss',
    import.meta.dirname + '/app/assets/styles/working-index.css',
    import.meta.dirname + '/app/assets/styles/landing.scss',
  ],
})
