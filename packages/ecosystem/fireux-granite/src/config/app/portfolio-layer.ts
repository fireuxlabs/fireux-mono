// packages/ecosystem/fireux-granite/src/config/app/portfolio-layer.ts
import type { NuxtConfig } from '@nuxt/schema'

export default {
  extends: [
    'fireux-compliance/layer',
    'fireux-documents/layer',
    'fireux-tasks/layer',
    '../../runtime/nuxt.config.ts',
  ],
} satisfies NuxtConfig
