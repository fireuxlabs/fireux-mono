// packages/extensions/fireux-kitchens/entities/Menu/shared/menu.model.ts
import type { ItemCategory } from '../../Kitchen/records/Item/shared/item.model'
import type { MenuTheme } from './theme'

export type Menu = {
  name: string
  description: string
  public_menu_enabled: boolean
  theme?: MenuTheme
  sections?: MenuSection[]
  items: MenuItem[]
}

export type MenuSection = {
  id: string
  name: string
  description?: string
  menuItemIds: string[]
}

export type MenuItem = {
  id: string
  item_id: string
  name?: string
  price?: number
  options?: ItemOption[]
  extras?: ItemExtra[]
}

export type ItemOption = {
  id: string
  name: string
  description?: string
  price: number
}

export type ItemExtra = {
  id: string
  name: string
  price: number
}

export type MenuSummary = Pick<Menu, 'name' | 'theme'> & {
  id: string
  categories: ItemCategory[]
  itemCount: number
  sectionCount: number
  published: boolean
}

export type MenuIdentityChanges = Partial<Pick<Menu, 'name' | 'description' | 'theme'>>
export type OfferingFields = Omit<MenuItem, 'id' | 'item_id'>

export type MenuCommand =
  | { action: 'createSection'; name: string; description?: string }
  | { action: 'renameSection'; sectionId: string; name: string; description?: string }
  | { action: 'moveSection'; sectionId: string; direction: 'up' | 'down' }
  | { action: 'removeSection'; sectionId: string }
  | { action: 'publish' | 'withdraw' }
  | ({ action: 'edit' } & MenuIdentityChanges)
  | { action: 'add'; itemId: string }
  | { action: 'addOffering' | 'editOffering'; menuItemId: string; fields: OfferingFields; sectionIds: string[] }
  | { action: 'remove'; menuItemId: string }
  | { action: 'move'; menuItemId: string; sectionId: string | null; direction: 'up' | 'down' }
  | { action: 'price'; menuItemId: string; price: number | null }
