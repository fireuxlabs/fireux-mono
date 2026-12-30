// packages/extensions/fireux-suppliers/entities/Supplier/shared/supplier.model.ts
import type { Timestamp } from 'firebase-admin/firestore'

export type Supplier = {
  name: string
  description: string
  slug?: string
  context?: string
  owner_id?: string
  manager_id?: string
  operator_ids?: string[]
  business_id?: string
  catalogue_mode?: 'integrated' | 'directory_only'
  delivery_areas?: string[]
  active?: boolean
  archived?: boolean
  visible?: boolean
  created_at?: Timestamp
  updated_at?: Timestamp
  created_by?: string
  updated_by?: string
}

export type SupplierRead = {
  id: string
  name: string
  description: string
}
