// packages/extensions/fireux-kitchens/entities/Menu/shared/menu.model.ts
import type { MenuTheme } from './theme'

export type Menu = {
  name: string
  description: string
  published: boolean
  theme?: MenuTheme
  sections?: MenuSection[]
  items: MenuItem[]
}

export type MenuCreate = {
  name: string
  description?: string
}

export type MenuRead = {
  id: string
  name: string
  description: string
  published: boolean
  theme?: MenuTheme
  itemCount: number
  sectionCount: number
}

export type MenuUpdate = {
  name?: string
  description?: string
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

export type MenuItemFields = Pick<MenuItem, 'name' | 'price' | 'options' | 'extras'>
