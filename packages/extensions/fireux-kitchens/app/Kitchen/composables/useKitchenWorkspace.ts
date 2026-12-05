// packages/extensions/fireux-kitchens/app/Kitchen/composables/useKitchenWorkspace.ts
import { useKitchen } from './useKitchen'

export function useKitchenWorkspace(id?: string) {
  const kitchen = useKitchen({ id })
  return { kitchen, capabilities: kitchen.capabilities }
}
