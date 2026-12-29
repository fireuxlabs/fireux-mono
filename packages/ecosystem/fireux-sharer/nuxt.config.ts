// packages/ecosystem/fireux-sharer/nuxt.config.ts
export default defineNuxtConfig({
  srcDir: 'app',
  extends: ['fireux-core'],
  runtimeConfig: {
    fireux: { ecosystemId: 'sharer' },
    // Enable the public reader only when the deployment supplies its project.
    firebase: { projectId: '', databaseId: 'sharer', apiKey: '', authDomain: '' },
  },
})
