// packages/extensions/fireux-properties/entities/Property/server/update.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { identityPatch } from 'fireux-workspace/server/identity'
import { propertyIdentityFields, type PropertyRead, type PropertyUpdate } from '../shared/property.model'
import { toPropertyRead } from './read'

export async function updateProperty(db: Firestore, transaction: Transaction, id: string, input: PropertyUpdate): Promise<PropertyRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Property ID' })
  const reference = db.collection('properties').doc(id)
  const doc = await transaction.get(reference)
  const current = toPropertyRead(doc)
  if (!current) throw createError({ statusCode: 404 })
  const { changes, patch } = identityPatch(input, propertyIdentityFields, doc)
  transaction.update(reference, patch)
  return { ...current, ...changes }
}
