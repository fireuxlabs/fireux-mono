// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/shared/item.model.ts
export type KitchenItemFields = {
  name: string
  description: string
}

export type KitchenItem = KitchenItemFields & {
  id: string
}

export type KitchenItemChanges = Partial<KitchenItemFields>

export function projectItem(id: string, fields: Record<string, unknown>): KitchenItem {
  return {
    id,
    name: typeof fields.name === 'string' ? fields.name : '',
    description: typeof fields.description === 'string' ? fields.description : '',
  }
}
