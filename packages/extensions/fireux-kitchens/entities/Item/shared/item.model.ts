// packages/extensions/fireux-kitchens/entities/Item/shared/item.model.ts

export type KitchenItem = {
  id: string
  name: string
  description: string
  available: boolean
  category?: ItemCategory
  image?: string
}

export function matchesItem(item: KitchenItem, query: string) {
  const fold = (text: string) => text.normalize('NFD').replace(/\p{Mark}/gu, '').toLowerCase()
  return fold([item.name, item.description].join(' ')).includes(fold(query.trim()))
}

export type KitchenItemFields = Pick<KitchenItem, 'name' | 'description' | 'category'>
export type KitchenItemChanges = Partial<KitchenItemFields & Pick<KitchenItem, 'available'>>

export const itemCategories = [
  { label: 'Food', value: 'food' },
  { label: 'Drinks', value: 'drink' },
  { label: 'Merchandise', value: 'merchandise' },
] as const

export type ItemCategory = typeof itemCategories[number]['value']

export function isItemCategory(value: unknown): value is ItemCategory {
  return itemCategories.some(category => category.value === value)
}
