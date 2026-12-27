import { ecosystemConfig } from './src/config/firebase/ecosystem.config'

export default defineNuxtConfig({
  srcDir: 'app',
  extends: ['fireux-core'],
  runtimeConfig: {
    fireux: { ecosystemId: ecosystemConfig.ecosystemId },
  },
})
