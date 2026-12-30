// packages/extensions/fireux-businesses/entities/Business/shared/business.model.ts
import type { Timestamp } from 'firebase-admin/firestore'

export type Business = {
  name: string
  description: string
  owner_id?: string
  manager_id?: string
  operator_ids?: string[]
  email?: string
  phone?: string
  website?: string
  place_ids?: string[]
  created_at?: Timestamp
  updated_at?: Timestamp
  created_by?: string
  updated_by?: string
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
