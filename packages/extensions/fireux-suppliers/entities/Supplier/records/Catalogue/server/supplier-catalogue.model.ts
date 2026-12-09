// packages/extensions/fireux-suppliers/entities/Supplier/records/Catalogue/server/supplier-catalogue.model.ts
import type { Timestamp } from 'firebase-admin/firestore'

export type SupplierCatalogue = {
  supplier_id: string
  name: string
  description: string
  active: boolean
  sections: SupplierCatalogueSection[]
  sort_order: number
  created_at?: Timestamp
  updated_at?: Timestamp
  created_by?: string
  updated_by?: string
}

export type SupplierCatalogueSection = {
  id: string
  label: string
  description: string
  items: SupplierCatalogueItem[]
  sort_order: number
}

export type SupplierCatalogueItem = {
  id: string
  supplier_item_id: string
  product_id: string
  label: string
  active: boolean
  sort_order: number
}
