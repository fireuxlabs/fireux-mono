// packages/extensions/fireux-products/entities/Product/shared/product.model.ts
export type ProductDocument = {
  name: string
  description?: string
  category?: string
  image_url?: string
  image_alt?: string
  price?: number
  currency?: string
  status: 'draft' | 'published'
  kind: 'concept' | 'product'
  source_app_id: string
}

export type ProductInput = Pick<ProductDocument, 'name' | 'kind' | 'description'>
