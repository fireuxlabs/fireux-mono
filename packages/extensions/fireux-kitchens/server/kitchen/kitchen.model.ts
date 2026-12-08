export type Kitchen = {
  id: string
  name: string
  short_name?: string
  slug?: string
  description: string
  context?: string
  logo_image?: string
  image_url?: string
  owner_id?: string
  manager_id?: string
  operator_ids?: string[]
  place_id?: string
  currency?: string
  visible?: boolean
}

export type KitchenDocument = Omit<Kitchen, 'id'>
