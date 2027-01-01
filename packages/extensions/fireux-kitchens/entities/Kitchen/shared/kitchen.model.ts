// packages/extensions/fireux-kitchens/entities/Kitchen/shared/kitchen.model.ts
import type { IdentityText } from 'fireux-workspace/identity'
import type { ItemRead } from '../../Item/shared/item.model'
import type { MenuRead } from '../../Menu/shared/menu.model'

export const kitchenIdentityFields = {
  cuisine: 'Cuisine',
  establishment_type: 'Establishment type',
}

export type Kitchen = {
  name: string
  description: string
  identity?: KitchenIdentity

  // Stored preferences only. Menu documents live in the child collection.
  menus?: { translation?: boolean; primary_menu_id?: string }
}

export type KitchenCreate = {
  name: string
  description?: string
}

export type KitchenRead = {
  id: string
  name: string
  description: string
}

export type KitchenUpdate = {
  name?: string
  description?: string
  identity?: IdentityText<typeof kitchenIdentityFields>
}

export type KitchenIdentity = IdentityText<typeof kitchenIdentityFields> & {
  logo?: string
  currency?: string
  visible?: boolean
}

// Child collections, never embedded in the Kitchen document.
export type KitchenCollections = {
  items: ItemRead[]
  menus: MenuRead[]
}
