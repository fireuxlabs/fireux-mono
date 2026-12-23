// packages/extensions/fireux-kitchens/entities/Menu/shared/menu.model.ts
import type { MenuTheme } from './theme'

export type KitchenMenus = {
  hello: string
  translation: boolean
}

export type Menu = {
  name: string
  description: string
  published: boolean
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

export type MenuCard = Pick<
  Menu,
  'name' | 'description' | 'theme' | 'published'
> & {
  id: string
  createdIndividually?: boolean
  itemCount: number
  sectionCount: number
}

export type MenuItemFields = Pick<MenuItem, 'name' | 'price' | 'options' | 'extras'>
