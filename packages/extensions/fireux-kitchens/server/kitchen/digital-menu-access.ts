// packages/extensions/fireux-kitchens/server/kitchen/digital-menu-access.ts
import { createError, setResponseHeader, type H3Event } from 'h3'
import { isMiseboxKitchenInspection } from './misebox-inspection'
import { requireKitchenRead } from './require-read'

function hasDigitalMenuScope(event: H3Event) {
  const config = useRuntimeConfig(event)
  return config.public.fireux?.appId === 'misebox-app' && config.kitchen.scope === 'owned' &&
    config.kitchen.id === '' && !isMiseboxKitchenInspection(event)
}

export function isKitchenMenuReadTarget(event: H3Event) {
  return isFirebasePilotReadTarget(event) && hasDigitalMenuScope(event)
}

export function isKitchenMenuWriteTarget(event: H3Event) {
  return isFirebasePilotWriteTarget(event) && hasDigitalMenuScope(event)
}

export function isKitchenPublicMenuTarget(event: H3Event) {
  return isFirebasePilotPublicReadTarget(event) && hasDigitalMenuScope(event)
}

export function requireKitchenMenuRead(event: H3Event) {
  return requireKitchenMenuAccess(event, isKitchenMenuReadTarget(event))
}

export function requireKitchenMenuWrite(event: H3Event) {
  return requireKitchenMenuAccess(event, isKitchenMenuWriteTarget(event))
}

async function requireKitchenMenuAccess(event: H3Event, allowed: boolean) {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  if (!allowed) {
    throw createError({ statusCode: 503, statusMessage: 'Kitchen Menu management is unavailable' })
  }

  const { db, kitchen, uid } = await requireKitchenRead(event)
  return { reference: db.collection('kitchens').doc(kitchen.id), uid }
}
