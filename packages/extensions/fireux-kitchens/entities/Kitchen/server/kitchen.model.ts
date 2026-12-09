// packages/extensions/fireux-kitchens/entities/Kitchen/server/kitchen.model.ts
import type { Timestamp } from 'firebase-admin/firestore'

export type Kitchen = {
  name: string
  description: string
  short_name?: string
  slug?: string
  logo_image?: string
  image_url?: string
  context?: string
  owner_id?: string
  manager_id?: string
  operator_ids?: string[]
  place_id?: string
  currency?: string
  active?: boolean
  visible?: boolean
  created_at?: Timestamp
  updated_at?: Timestamp
  created_by?: string
  updated_by?: string
}
