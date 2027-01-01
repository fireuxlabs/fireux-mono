// packages/extensions/fireux-businesses/entities/Business/shared/business.model.ts
export type Business = {
  name: string
  description: string
  identity?: { logo?: string }
}

export type BusinessCreate = {
  name: string
  description?: string
}

export type BusinessRead = {
  id: string
  name: string
  description: string
}

export type BusinessUpdate = {
  name?: string
  description?: string
}
