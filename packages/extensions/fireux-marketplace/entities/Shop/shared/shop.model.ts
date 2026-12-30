// packages/extensions/fireux-marketplace/entities/Shop/shared/shop.model.ts
export type Shop = {
  slug: string
  name: string
  description: string
  image_url?: string
  image_alt?: string
}

export type ShopCreate = Shop

export type ShopRead = Shop & {
  id: string
  locality: string
  postal_code: string
  section_ids: string[]
  fulfilment_methods: ('collection' | 'local_delivery')[]
}

export type ShopUpdate = {
  name?: string
  description?: string
  image_url?: string
  image_alt?: string
}
