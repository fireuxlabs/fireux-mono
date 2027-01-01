// packages/extensions/fireux-suppliers/entities/Supplier/shared/supplier.model.ts
import { regionalFields } from 'fireux-workspace/settings'
import { contactFields, type IdentityText } from 'fireux-workspace/identity'
import type { Timestamp } from 'firebase-admin/firestore'

// Existing directory records resolve their display fields through Business and Place.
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

export const supplierIdentityFields = {
  supply_categories: 'Supply categories',
  service_area: 'Service area',
}

// New operator records are private and carry no directory publication fields.
export type SupplierWorkspace = {
  name: string
  description: string
  identity?: IdentityText<typeof supplierIdentityFields> & { logo?: string; currency?: string }
}

export type SupplierCreate = {
  name: string
  description?: string
}

export type SupplierRead = {
  id: string
  name: string
  description: string
}

export type SupplierUpdate = {
  name?: string
  description?: string
  identity?: IdentityText<typeof supplierIdentityFields>
}

export function isSupplierWorkspace(data: Record<string, unknown>) {
  if (Object.keys(data).some(key => !['name', 'description', 'identity', 'currency'].includes(key))) return false
  const { identity } = data
  const allowed = { ...contactFields, ...regionalFields, ...supplierIdentityFields }
  return identity === undefined || (identity?.constructor === Object &&
    Object.entries(identity).every(([key, value]) =>
      typeof value === 'string' && (key === 'logo' || key === 'currency' || Object.hasOwn(allowed, key))))
}
