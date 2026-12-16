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
}

export type MenuItem = {
  item_id: string
  section_id?: string
  price?: number
}

export type MenuSummary = Pick<Menu, 'name' | 'theme'> & {
  id: string
  categories: ItemCategory[]
  itemCount: number
  sectionCount: number
  published: boolean
}

export type MenuIdentityChanges = Partial<Pick<Menu, 'name' | 'description' | 'theme'>>

export type MenuCommand =
  | { action: 'createSection'; name: string }
  | { action: 'renameSection'; sectionId: string; name: string }
  | { action: 'moveSection'; sectionId: string; direction: 'up' | 'down' }
  | { action: 'removeSection'; sectionId: string }
  | { action: 'assign'; itemId: string; sectionId: string | null }
  | { action: 'publish' | 'withdraw' }
  | ({ action: 'edit' } & MenuIdentityChanges)
  | { action: 'add' | 'remove'; itemId: string }
  | { action: 'move'; itemId: string; direction: 'up' | 'down' }
  | { action: 'price'; itemId: string; price: number | null }
