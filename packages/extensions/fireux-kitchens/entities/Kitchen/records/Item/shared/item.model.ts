// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/shared/item.model.ts
export const itemCategories = [
  { label: 'Food', value: 'food' },
  { label: 'Drinks', value: 'drink' },
  { label: 'Merchandise', value: 'merchandise' },
] as const

export type KitchenItemKind = typeof itemCategories[number]['value']

export function isKitchenItemKind(value: unknown): value is KitchenItemKind {
  return itemCategories.some(category => category.value === value)
}

export type KitchenItemFields = {
  name: string
  description: string
  item_kind?: KitchenItemKind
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
    ...(isKitchenItemKind(fields.item_kind) && { item_kind: fields.item_kind }),
    image: url?.protocol === 'https:' && !url.username && !url.password ? url.href : '',
  }
}
