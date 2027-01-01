// packages/extensions/fireux-agencies/entities/Agency/server/delete.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function deleteAgency(db: Firestore, transaction: Transaction, id: string): Promise<void> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Agency ID' })
  const agency = db.collection('agencies').doc(id)
  const data = (await transaction.get(agency)).data()
  if (!data) throw createError({ statusCode: 404 })
  if (typeof data.name !== 'string' || !data.name.trim() || typeof data.description !== 'string' ||
    Object.keys(data).some(key => !['name', 'description', 'identity'].includes(key)) ||
    (data.identity !== undefined && (data.identity?.constructor !== Object || Object.keys(data.identity).length > 0))) {
    throw createError({ statusCode: 409 })
  }

  const linked = await transaction.get(db.collectionGroup('tasks')
    .where('linked_entity_type', '==', 'agency').where('linked_entity_id', '==', id).select().limit(1))
  if (!linked.empty || (await agency.listCollections()).length) throw createError({ statusCode: 409 })
  transaction.delete(agency)
}
