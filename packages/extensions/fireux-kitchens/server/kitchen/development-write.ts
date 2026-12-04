// packages/extensions/fireux-kitchens/server/kitchen/development-write.ts
import { createError, setResponseHeader, type H3Event } from 'h3'
import { requireKitchenRead } from './require-read'

export function isKitchenDevelopmentWriteTarget(event: H3Event) {
  const config = useRuntimeConfig(event)
  return config.public.fireux.appId === 'misebox-app' && config.kitchen.scope === 'owned' &&
    config.kitchen.id === '' && config.firebase.projectId === 'demo-misebox' && isProvisioningTarget(event)
}

export async function requireKitchenDevelopmentWrite(event: H3Event) {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  if (!isKitchenDevelopmentWriteTarget(event)) {
    throw createError({ statusCode: 503, statusMessage: 'Kitchen editing requires the Misebox development emulator' })
  }

  const { db, kitchen, uid } = await requireKitchenRead(event)
  return { reference: db.collection('kitchens').doc(kitchen.id), uid }
}
