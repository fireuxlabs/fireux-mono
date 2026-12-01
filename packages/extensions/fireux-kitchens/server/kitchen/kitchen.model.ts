export type Kitchen = {
  id: string
  slug?: string
  name: string
  description: string
  currency?: string
  visible?: boolean
  context?: string
  owner_id: string
  place_id?: string
}

export type KitchenDocument = Omit<Kitchen, 'id'>
