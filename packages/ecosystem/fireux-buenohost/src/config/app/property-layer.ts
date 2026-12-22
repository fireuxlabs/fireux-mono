// packages/ecosystem/fireux-buenohost/src/config/app/property-layer.ts
import type { NuxtConfig } from '@nuxt/schema'

export default {
  extends: [
    'fireux-reservations/layer',
    '../../runtime/nuxt.config.ts',
  ],
} satisfies NuxtConfig
