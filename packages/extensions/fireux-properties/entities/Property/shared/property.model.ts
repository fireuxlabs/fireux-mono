// packages/extensions/fireux-properties/entities/Property/shared/property.model.ts
export type Property = {
  name: string
  description: string
  identity?: { logo?: string }
}

export type PropertyCreate = {
  name: string
  description?: string
}

export type PropertyRead = {
  id: string
  name: string
  description: string
}

export type PropertyUpdate = {
  name?: string
  description?: string
}
