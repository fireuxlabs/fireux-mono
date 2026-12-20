// packages/extensions/fireux-properties/entities/Property/server/property.model.ts
import type { Timestamp } from 'firebase-admin/firestore'

export type Property = {
  name: string
  description: string
  slug?: string
  image_url?: string
  context?: string
  owner_id?: string
  manager_id?: string
  operator_ids?: string[]
  place_id?: string
  portfolio_id?: string
  property_type?: 'residential' | 'commercial' | 'mixed'
  unit_count?: number
  valuation?: PropertyValuation
  publication_state?: 'draft' | 'published' | 'retired'
  active?: boolean
  created_at?: Timestamp
  updated_at?: Timestamp
  created_by?: string
  updated_by?: string
}

export type PropertyValuation = {
  estimated_value: number | null
  currency_code: string
}
