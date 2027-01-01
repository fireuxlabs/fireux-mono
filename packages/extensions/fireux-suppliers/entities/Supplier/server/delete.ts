// packages/extensions/fireux-suppliers/entities/Supplier/server/delete.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function deleteSupplier(db: Firestore, transaction: Transaction, id: string): Promise<void> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Supplier ID' })
  const supplier = db.collection('suppliers').doc(id)
  const data = (await transaction.get(supplier)).data()
  if (!data) throw createError({ statusCode: 404 })
  if (typeof data.name !== 'string' || !data.name.trim() || typeof data.description !== 'string' ||
    Object.keys(data).some(key => !['name', 'description', 'identity'].includes(key)) ||
    (data.identity !== undefined && (data.identity?.constructor !== Object || Object.keys(data.identity).length > 0))) {
    throw createError({ statusCode: 409 })
  }

  const linked = await transaction.get(db.collectionGroup('tasks')
    .where('linked_entity_type', '==', 'supplier').where('linked_entity_id', '==', id).select().limit(1))
  if (!linked.empty || (await supplier.listCollections()).length) throw createError({ statusCode: 409 })
  transaction.delete(supplier)
}
