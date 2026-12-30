// packages/extensions/fireux-suppliers/entities/Supplier/server/read.ts
import type { DocumentSnapshot, Firestore } from 'firebase-admin/firestore'
import type { SupplierRead } from '../shared/supplier.model'

const fields = ['name', 'description', 'active', 'visible', 'archived', 'business_id']

function toSupplierRead(doc: DocumentSnapshot): SupplierRead | undefined {
  const data = doc.data()
  if (!data || data.active !== true || data.visible !== true || data.archived !== false ||
    !isFirestoreDocumentId(data.business_id)) return
  const { name, description } = data
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: doc.id, name, description }
}

export async function readSupplierCollection(db: Firestore) {
  const { docs } = await db.collection('suppliers').select(...fields).limit(100).get()
  return docs.map(toSupplierRead).filter(record => record !== undefined)
}

export const { readDetail: readSupplierDetail } = createEntityReader('suppliers', fields, toSupplierRead)
