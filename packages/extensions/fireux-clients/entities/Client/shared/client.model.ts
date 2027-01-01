// packages/extensions/fireux-clients/entities/Client/shared/client.model.ts
import type { IdentityText } from 'fireux-workspace/identity'

export const clientIdentityFields = {
  organisation_type: 'Organisation type',
  industry: 'Industry',
}

export type Client = {
  name: string
  description: string
  identity?: IdentityText<typeof clientIdentityFields> & { logo?: string; currency?: string }
}

export type ClientCreate = {
  name: string
  description?: string
}

export type ClientRead = {
  id: string
  name: string
  description: string
}

export type ClientUpdate = {
  name?: string
  description?: string
  identity?: IdentityText<typeof clientIdentityFields>
}
