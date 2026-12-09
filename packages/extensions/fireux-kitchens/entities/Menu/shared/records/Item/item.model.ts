// packages/extensions/fireux-kitchens/entities/Menu/shared/records/Item/item.model.ts
export type MenuItem = {
  item_id: string
  status?: 'active' | 'archived'
  name: string
  description?: string
  price?: number
  image?: string
}
