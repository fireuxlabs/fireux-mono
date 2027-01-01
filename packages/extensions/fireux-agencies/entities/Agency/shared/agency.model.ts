// packages/extensions/fireux-agencies/entities/Agency/shared/agency.model.ts
import type { IdentityText } from 'fireux-workspace/identity'

export const agencyIdentityFields = {
  specialisms: 'Specialisms',
  industries_served: 'Industries served',
}

export type Agency = {
  name: string
  description: string
  identity?: IdentityText<typeof agencyIdentityFields> & { logo?: string; currency?: string }
}

export type AgencyCreate = {
  name: string
  description?: string
}

export type AgencyRead = {
  id: string
  name: string
  description: string
}

export type AgencyUpdate = {
  name?: string
  description?: string
  identity?: IdentityText<typeof agencyIdentityFields>
}
