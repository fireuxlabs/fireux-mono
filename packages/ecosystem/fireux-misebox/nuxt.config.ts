// packages/ecosystem/fireux-misebox/nuxt.config.ts
import { ecosystemConfig } from './src/config/firebase/ecosystem.config'

export default defineNuxtConfig({
  srcDir: 'app',
  extends: ['fireux-core'],
  runtimeConfig: {
    firebase: ecosystemConfig.firebase,
    fireux: { ecosystemId: ecosystemConfig.ecosystemId },
  },
})
