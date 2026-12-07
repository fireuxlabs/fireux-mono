// packages/extensions/fireux-kitchens/server/kitchen/read-scope.ts
import { createError, type H3Event } from 'h3'

export function getDesignatedKitchenId(event: H3Event) {
  const { scope, id } = useRuntimeConfig(event).kitchen
  if (scope === 'owned' && id === '') return null
  if (scope === 'designated' && typeof id === 'string' && id === id.trim() && isFirestoreDocumentId(id)) return id
  throw createError({ statusCode: 503, statusMessage: 'Invalid Kitchen deployment scope' })
}

export function hasMiseboxKitchenWorkspace(event: H3Event) {
  const { kitchen, public: publicConfig } = useRuntimeConfig(event)
  return publicConfig.fireux?.appId === 'misebox-app' && kitchen.scope === 'owned' && kitchen.id === ''
}
