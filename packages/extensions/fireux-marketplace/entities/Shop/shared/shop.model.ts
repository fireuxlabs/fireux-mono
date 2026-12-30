// packages/extensions/fireux-marketplace/entities/Shop/shared/shop.model.ts
export type Shop = {
  name: string
  description: string
  slug: string
  locality: string
  postal_code: string
  image_url?: string
  image_alt?: string
  section_ids: string[]
  fulfilment_methods: ('collection' | 'local_delivery')[]
}

export type ShopCreate = {
  slug: string
  name: string
  description: string
  image_url?: string
  image_alt?: string
}

export type ShopUpdate = {
  name?: string
  description?: string
  image_url?: string
  image_alt?: string
}

export type ShopRead = Shop & {
  id: string
}
