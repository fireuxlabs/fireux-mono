import type { NuxtConfig } from '@nuxt/schema'

/** Historical composition for the declared portfolio Workspace. */
export default {
  extends: [
    'fireux-properties/legacy-layer',
    'fireux-compliance/layer',
    'fireux-documents/layer',
    'fireux-tasks/layer',
    '../../runtime/nuxt.config.ts',
  ],
} satisfies NuxtConfig
