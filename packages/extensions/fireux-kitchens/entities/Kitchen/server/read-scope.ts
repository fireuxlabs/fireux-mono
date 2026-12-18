// packages/extensions/fireux-kitchens/entities/Kitchen/server/read-scope.ts
import type { H3Event } from 'h3'

export function hasMiseboxKitchenWorkspace(event: H3Event) {
  const { kitchen, public: publicConfig } = useRuntimeConfig(event)
  return publicConfig.fireux?.appId === 'misebox-app' && kitchen.scope === 'owned' && kitchen.id === ''
}
