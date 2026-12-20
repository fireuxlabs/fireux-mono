// packages/extensions/fireux-kitchens/entities/Kitchen/shared/kitchen.model.ts
import type { KitchenMenus } from '../../Menu/shared/menu.model'

export type Kitchen = {
  name: string
  description: string

  // Capabilities
  identity?: KitchenIdentity
  menus?: KitchenMenus
  items?: KitchenItems
}

export type KitchenIdentity = {
  logo?: string
  logoBackgroundColor?: string
  currency?: string
  visible: boolean
}

export type KitchenItems = Record<string, never>

export type KitchenChanges = Partial<
  Pick<Kitchen, 'name' | 'description'> & Pick<KitchenIdentity, 'currency' | 'visible'>
>
