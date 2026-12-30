// packages/extensions/fireux-suppliers/entities/Supplier/shared/supplier.model.ts
import type { Timestamp } from 'firebase-admin/firestore'

export type Supplier = {
  id?: string
  context?: string
  business_id: string
  management: { mode: 'root' | 'workspace' } | { mode: 'app'; app_id: string }
  identity: {
    slug: string
    status: 'active' | 'inactive' | 'archived'
    visibility: boolean
  }
  catalogue: { mode: 'integrated' | 'directory_only' }
  delivery: { areas: string[] }
  created: { at: Timestamp; by?: string; app_id?: string }
  updated: { at: Timestamp; by?: string }
}

export type SupplierRead = {
  id: string
  name: string
  description: string
}
