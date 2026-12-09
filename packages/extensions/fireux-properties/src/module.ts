import { defineNuxtModule } from '@nuxt/kit'
import { registerReservedRootRouteKeys } from 'fireux-core/config/module/reserved-route-keys'
import type {
  FireuxSeoExtendContext,
  FireuxSeoSitemapsExtendContext,
} from 'fireux-core/config/app/seo-config'
import { configureRuntimeDefaults } from 'fireux-core/config/module/runtime-config'

export interface ModuleOptions {
  enabled?: boolean
}

declare module '@nuxt/schema' {
  interface NuxtConfig {
    fireuxProperties?: Partial<ModuleOptions>
  }
  interface NuxtOptions {
    fireuxProperties?: Partial<ModuleOptions>
  }
}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: 'fireux-properties',
    version: '0.1.0',
    configKey: 'fireuxProperties',
    compatibility: { nuxt: '^4.1.0' },
  },
  defaults: {
    enabled: true,
  },
  setup(options, nuxt) {
    registerReservedRootRouteKeys(nuxt, ['portfolios', 'properties'])
    nuxt.hook('fireux:seo:extend' as any, (ctx: FireuxSeoExtendContext) => {
      ctx.addHub('/portfolios')
      ctx.addStaticPath('/portfolios/learn-more')
    })
    nuxt.hook(
      'fireux:seo:sitemaps:extend' as any,
      (ctx: FireuxSeoSitemapsExtendContext) => {
        ctx.addEntity({
          entityKey: 'portfolios',
          canonicalCollectionPath: 'portfolios',
          routePrefix: '/portfolios',
          routeIdentity: 'document-id',
          publicField: 'identity.status',
          publicValue: 'active',
        })
      }
    )

    configureRuntimeDefaults(
      nuxt,
      'properties',
      { enabled: options.enabled !== false },
      { merge: true }
    )
  },
})
