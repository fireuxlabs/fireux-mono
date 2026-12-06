// packages/extensions/fireux-kitchens/app/Kitchen/composables/useKitchenWorkspace.ts
import { useKitchen } from './useKitchen'

import { useMenu } from '../../Menu/composables/useMenu'

export function useKitchenWorkspace(id?: string) {
  const kitchen = useKitchen({ id })
  return {
    kitchen,
    capabilities: {
      ...kitchen.capabilities,
      menus: {
        collection: () => useMenu({ kitchenId: id }),
        detail: (menuId?: string) => useMenu({ kitchenId: id, menuId }),
      },
    },
  }
}
