// packages/extensions/fireux-properties/entities/Property/server/delete.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function deleteProperty(db: Firestore, transaction: Transaction, id: string): Promise<void> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Property ID' })
  const property = db.collection('properties').doc(id)
  const data = (await transaction.get(property)).data()
  if (!data) throw createError({ statusCode: 404 })
  if (typeof data.name !== 'string' || !data.name.trim() || typeof data.description !== 'string' ||
    Object.keys(data).some(key => !['name', 'description', 'identity'].includes(key)) ||
    (data.identity !== undefined && (data.identity?.constructor !== Object || Object.keys(data.identity).length > 0))) {
    throw createError({ statusCode: 409 })
  }

  const dependencies = [
    property.collection('reservations'),
    property.collection('reservation-nights'),
    db.collectionGroup('compliance-records').where('property_id', '==', id),
    db.collectionGroup('document-links').where('target_type', '==', 'property').where('target_id', '==', id),
    db.collectionGroup('tasks').where('linked_entity_type', '==', 'property').where('linked_entity_id', '==', id),
  ]
  for (const query of dependencies) {
    if (!(await transaction.get(query.select().limit(1))).empty) throw createError({ statusCode: 409 })
  }
  if ((await property.listCollections()).length) throw createError({ statusCode: 409 })
  transaction.delete(property)
}
