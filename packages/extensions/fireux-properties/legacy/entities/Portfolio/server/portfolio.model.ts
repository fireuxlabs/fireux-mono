// packages/extensions/fireux-properties/entities/Portfolio/server/portfolio.model.ts
import type { Timestamp } from 'firebase-admin/firestore'

export type Portfolio = {
  name: string
  description: string
  slug?: string
  image_url?: string
  tagline?: string
  context?: string
  owner_id?: string
  manager_id?: string
  operator_ids?: string[]
  owner_label?: string
  strategy_label?: string
  region_label?: string
  notes?: string
  active?: boolean
  created_at?: Timestamp
  updated_at?: Timestamp
  created_by?: string
  updated_by?: string
}
