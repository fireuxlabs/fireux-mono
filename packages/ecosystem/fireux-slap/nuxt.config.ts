export default defineNuxtConfig({
  srcDir: 'app',
  extends: ['fireux-core'],
  runtimeConfig: {
    fireux: { ecosystemId: 'slap' },
  },
})
