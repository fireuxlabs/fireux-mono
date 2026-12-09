// Concurrent edit — 2026-07-21 13:00 CEST — Misebox Jobs workplace adapter: register ecosystem-owned cross-extension composition.
// Concurrent edit — 2026-07-22 12:37 CEST — Shared Job spine alignment: keep the Kitchen adapter scoped to Professional Experience, outside Job creation.
import { createResolver, defineNuxtModule } from '@nuxt/kit'
import type { Nuxt, NuxtModule } from '@nuxt/schema'
import { configureFireuxEcosystemModule } from 'fireux-core/config/module/ecosystem-wiring'
import { ecosystemConfig } from './config/firebase/ecosystem.config.ts'
import { configureComponents } from './config/module/components-config.ts'
import { configureModulePages } from './config/module/pages-config.ts'
import { configureRuntimeConfig } from './config/module/runtime-config.ts'

const module: NuxtModule<Record<string, never>> = defineNuxtModule({
  meta: {
    name: 'fireux-misebox',
    version: '0.1.0',
    configKey: 'fireuxMisebox',
  },
  setup(_options: Record<string, never>, nuxt: Nuxt) {
    const resolver = createResolver(import.meta.url)
    configureFireuxEcosystemModule(resolver, nuxt, {
      ecosystem: ecosystemConfig,
      configureRuntimeConfig,
      configurePages: configureModulePages,
      configureComponents,
    })
  },
})

export default module
