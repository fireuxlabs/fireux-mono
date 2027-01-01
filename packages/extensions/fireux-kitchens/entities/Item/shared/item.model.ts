// packages/extensions/fireux-kitchens/entities/Item/shared/item.model.ts
export type Item = {
  name: string
  description: string
  available: boolean
  category?: ItemCategory
  image?: string | ItemPhoto
}

export type ItemPhoto = { revision: string; thumbnail: string }

export const itemPortrait = { width: 1080, height: 1350 } as const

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
  imageRevision?: string
}

export type ItemUpdate = {
  photo?: { expected: string | null; png: string | null }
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
