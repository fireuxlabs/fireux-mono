// packages/extensions/fireux-kitchens/entities/Kitchen/shared/kitchen.model.ts
import type { ItemRead } from '../../Item/shared/item.model'
import type { Menu } from '../../Menu/shared/menu.model'

export type KitchenRead = {
  id: string
  name: string
  description: string
}

export type Kitchen = {
  name: string
  description: string
  identity?: KitchenIdentity

  // Capabilities
  menus?: KitchenMenus
  items?: KitchenItems
}

export type KitchenCreate = {
  name: string
  description?: string
}

export type KitchenUpdate = {
  name?: string
  description?: string
  identity?: {
    currency?: string
    visible?: boolean
  }
  menus?: {
    settings: {
      translation?: boolean
    }
  }
}

export type KitchenDetail = KitchenRead & Pick<Kitchen, 'identity'> & {
  menus?: Pick<KitchenMenus, 'settings'>
  items?: Pick<KitchenItems, 'settings'>
}

export type KitchenIdentity = {
  logo?: string
  currency?: string
  visible: boolean
}

export type KitchenMenus = {
  settings: { translation: boolean }
  menus: Menu[]
}

export type KitchenItems = {
  settings: Record<string, never>
  items: ItemRead[]
}
