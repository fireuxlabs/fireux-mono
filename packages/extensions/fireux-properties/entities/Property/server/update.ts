// packages/extensions/fireux-properties/entities/Property/server/update.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { PropertyRead, PropertyUpdate } from '../shared/property.model'
import { toPropertyRead } from './read'

export async function updateProperty(db: Firestore, transaction: Transaction, id: string, input: PropertyUpdate): Promise<PropertyRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Property ID' })
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })

  const reference = db.collection('properties').doc(id)
  const current = toPropertyRead(await transaction.get(reference))
  if (!current) throw createError({ statusCode: 404 })
  transaction.update(reference, result.changes)
  return { ...current, ...result.changes }
}
