// packages/extensions/fireux-kitchens/entities/Menu/shared/menu.model.ts
import type { ItemRead } from '../../Item/shared/item.model'
import type { MenuTheme } from './theme'

export type Menu = {
  name: string
  description: string
  published: boolean
  theme?: MenuTheme
  // Private Storage object paths, in source page order.
  sourceFiles?: string[]
  importSource?: string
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

export type MenuDetail = MenuRead & Pick<Menu, 'items' | 'sections'> & {
  currency?: string
  // Historical menus without an explicit published flag are read-only.
  draft: boolean
  catalogue: ItemRead[]
  sourceFileCount: number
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
