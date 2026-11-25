import type { Resolver } from '@nuxt/kit'
import { registerComponentsDir } from './module-helpers.ts'

export function configureComponents(resolver: Resolver) {
  registerComponentsDir(resolver, './runtime/ecosystem/components', {
    global: false,
    pathPrefix: true,
    prefix: 'Ecosystem',
  })

  registerComponentsDir(resolver, './runtime/user/components', {
    global: false,
    pathPrefix: true,
    prefix: 'User',
  })
}
