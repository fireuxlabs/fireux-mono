import { defineNuxtModule } from '@nuxt/kit'
import { registerReservedRootRouteKeys } from 'fireux-core/config/module/reserved-route-keys'
import type { FireuxSeoExtendContext } from 'fireux-core/config/app/seo-config'

export default defineNuxtModule({
  meta: {
    name: 'fireux-suppliers',
    version: '0.1.0',
    configKey: 'fireuxSuppliers',
    compatibility: { nuxt: '^4.1.0' },
  },
  setup(_options, nuxt) {
    registerReservedRootRouteKeys(nuxt, ['suppliers'])
    nuxt.hook('fireux:seo:extend' as any, (ctx: FireuxSeoExtendContext) => {
      ctx.addHub('/suppliers')
      ctx.addStaticPath('/suppliers/learn-more')
    })
  },
})
