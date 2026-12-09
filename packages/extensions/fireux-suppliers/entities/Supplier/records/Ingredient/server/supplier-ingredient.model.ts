// packages/extensions/fireux-suppliers/entities/Supplier/records/Ingredient/server/supplier-ingredient.model.ts
import type { Timestamp } from 'firebase-admin/firestore'

export type SupplierIngredient = {
  supplier_id: string
  ingredient_id: string
  status: string
  preferred_product_id?: string
  notes: string
  active: boolean
  created_at?: Timestamp
  updated_at?: Timestamp
  created_by?: string
  updated_by?: string
}
