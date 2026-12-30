// packages/extensions/fireux-properties/entities/Property/shared/property.model.ts
export type PropertyRead = {
  id: string
  name: string
  description: string
}

export type Property = {
  name: string
  description: string
}

export type PropertyCreate = {
  name: string
  description?: string
}

export type PropertyUpdate = {
  name?: string
  description?: string
}
