// packages/extensions/fireux-projects/entities/Project/server/project.model.ts
import type { Timestamp } from 'firebase-admin/firestore'

export type Project = {
  name: string
  description: string
  image_url?: string
  owner_id?: string
  manager_id?: string
  operator_ids?: string[]
  active?: boolean
  created_at?: Timestamp
  updated_at?: Timestamp
  created_by?: string
  updated_by?: string
}
