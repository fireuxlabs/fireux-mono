// packages/extensions/fireux-properties/entities/Property/shared/property.model.ts
import type { IdentityText } from 'fireux-workspace/identity'

export const propertyIdentityFields = {
  property_type: 'Property type',
}

export type Property = {
  name: string
  description: string
  identity?: IdentityText<typeof propertyIdentityFields> & { logo?: string; currency?: string }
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
  identity?: IdentityText<typeof propertyIdentityFields>
}
