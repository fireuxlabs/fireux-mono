// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/shared/item.model.ts
export const itemCategories = [
  { label: 'Food', value: 'food' },
  { label: 'Drinks', value: 'drink' },
  { label: 'Merchandise', value: 'merchandise' },
] as const

export type KitchenItemCategory = typeof itemCategories[number]['value']

export function isKitchenItemCategory(value: unknown): value is KitchenItemCategory {
  return itemCategories.some(category => category.value === value)
}

export type KitchenItemFields = {
  name: string
  description: string
  category?: KitchenItemCategory
}

export type KitchenItem = KitchenItemFields & {
  id: string
  image: string
}

export type KitchenItemChanges = Partial<KitchenItemFields>

export function projectItem(id: string, fields: Record<string, unknown>): KitchenItem {
  const url = typeof fields.image === 'string' ? URL.parse(fields.image) : null
  return {
    id,
    name: typeof fields.name === 'string' ? fields.name : '',
    description: typeof fields.description === 'string' ? fields.description : '',
    ...(isKitchenItemCategory(fields.category) && { category: fields.category }),
    image: url?.protocol === 'https:' && !url.username && !url.password ? url.href : '',
  }
}
