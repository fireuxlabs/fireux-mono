import type { H3Event } from 'h3'

export function isKitchenDevelopmentWriteTarget(event: H3Event) {
  const config = useRuntimeConfig(event)
  return config.public.fireux.appId === 'misebox-app' && config.kitchen.scope === 'owned' &&
    config.kitchen.id === '' && config.firebase.projectId === 'demo-misebox' && isProvisioningTarget(event)
}
