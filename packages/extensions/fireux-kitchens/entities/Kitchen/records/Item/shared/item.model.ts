// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/shared/item.model.ts
export type KitchenItem = {
  id: string
  name: string
  description: string
}

export type KitchenItemChanges = Partial<Omit<KitchenItem, 'id'>>

export function projectItem(id: string, fields: Record<string, unknown>): KitchenItem {
  return {
    id,
    name: typeof fields.name === 'string' ? fields.name : '',
    description: typeof fields.description === 'string' ? fields.description : '',
  }
}
