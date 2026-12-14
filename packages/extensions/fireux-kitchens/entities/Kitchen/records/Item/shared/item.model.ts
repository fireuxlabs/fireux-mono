// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/shared/item.model.ts
export type KitchenItemFields = {
  name: string
  description: string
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
    image: url?.protocol === 'https:' && !url.username && !url.password ? url.href : '',
  }
}
