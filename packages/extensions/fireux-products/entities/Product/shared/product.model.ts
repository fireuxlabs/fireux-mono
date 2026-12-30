// packages/extensions/fireux-products/entities/Product/shared/product.model.ts
export type Product = {
  name: string
  description: string
  category?: string
  image_url?: string
  image_alt?: string
  price?: number
  currency?: string
  status: 'draft' | 'published'
  kind: 'concept' | 'product'
  source_app_id: string
}

export type ProductCreate = {
  name: string
  description?: string
  kind: Product['kind']
}

export type ProductRead = {
  id: string
  name: string
  description: string
  category?: string
  image_url?: string
  image_alt?: string
  price?: number
  currency?: string
  kind: Product['kind']
}

export type ProductUpdate = {
  name?: string
  description?: string
  kind?: Product['kind']
}
