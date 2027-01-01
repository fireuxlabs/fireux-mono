// packages/extensions/fireux-suppliers/entities/Supplier/server/workspace.ts
import type { DocumentSnapshot } from 'firebase-admin/firestore'
import { isSupplierWorkspace, type SupplierRead } from '../shared/supplier.model'

export function toSupplierWorkspaceRead(doc: DocumentSnapshot): SupplierRead | undefined {
  const data = doc.data()
  if (!data || !isSupplierWorkspace(data)) return
  const { name, description } = data
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: doc.id, name, description }
}
