// packages/extensions/fireux-businesses/entities/Business/server/delete.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { toBusinessRead } from './read'

export async function deleteBusiness(db: Firestore, transaction: Transaction, id: string): Promise<void> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Business ID' })
  const business = db.collection('businesses').doc(id)
  const current = await transaction.get(business)
  const data = current.data()
  if (!data) throw createError({ statusCode: 404 })
  if (!toBusinessRead(current) || Object.keys(data).some(key => !['name', 'description', 'identity'].includes(key)) ||
    (data.identity !== undefined && (data.identity?.constructor !== Object || Object.keys(data.identity).length > 0))) {
    throw createError({ statusCode: 409 })
  }

  for (const collection of ['jobs', 'suppliers']) {
    const linked = await transaction.get(db.collection(collection).where('business_id', '==', id).select().limit(1))
    if (!linked.empty) throw createError({ statusCode: 409 })
  }
  if ((await business.listCollections()).length) throw createError({ statusCode: 409 })
  transaction.delete(business)
}
