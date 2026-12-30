// packages/extensions/fireux-kitchens/entities/Item/shared/item.model.ts
export type Item = {
  name: string
  description: string
  available: boolean
  category?: ItemCategory
  image?: string
}

export type ItemCreate = {
  name: string
  description?: string
  category: ItemCategory
  available?: boolean
}

export type ItemRead = {
  id: string
  name: string
  description: string
  available: boolean
  category?: ItemCategory
  image?: string
}

export type ItemUpdate = {
  name?: string
  description?: string
  category?: ItemCategory
  available?: boolean
}

export const itemCategories = [
  { label: 'Food', value: 'food' },
  { label: 'Drinks', value: 'drink' },
  { label: 'Merchandise', value: 'merchandise' },
] as const

export type ItemCategory = typeof itemCategories[number]['value']

export function isItemCategory(value: unknown): value is ItemCategory {
  return itemCategories.some(category => category.value === value)
}
