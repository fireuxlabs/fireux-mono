import type { NuxtConfig } from '@nuxt/schema'

/** Historical composition for the declared property Workspace. */
export default {
  extends: [
    'fireux-properties/legacy-layer',
    'fireux-reservations/layer',
    '../../runtime/nuxt.config.ts',
  ],
} satisfies NuxtConfig
