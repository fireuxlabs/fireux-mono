import { defineNuxtModule } from '@nuxt/kit'
import type { FireuxSeoExtendContext } from 'fireux-core/config/app/seo-config'
import { configureRuntimeDefaults } from 'fireux-core/config/module/runtime-config'

export interface ModuleOptions {
  prefix?: string
}

declare module '@nuxt/schema' {
  interface NuxtConfig {
    fireuxBusinesses?: Partial<ModuleOptions>
  }
  interface NuxtOptions {
    fireuxBusinesses?: Partial<ModuleOptions>
  }
}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: 'fireux-businesses',
    version: '2.0.0',
    configKey: 'fireuxBusinesses',
    compatibility: { nuxt: '^4.1.0' },
  },
  defaults: { prefix: 'Fire' },
  async setup(_options, nuxt) {
    nuxt.hook('fireux:seo:extend' as any, (ctx: FireuxSeoExtendContext) => {
      ctx.addHub('/businesses')
      ctx.addStaticPath('/businesses/learn-more')
    })

    configureRuntimeDefaults(
      nuxt,
      'businesses',
      { enabled: true },
      { merge: true }
    )
  },
})
