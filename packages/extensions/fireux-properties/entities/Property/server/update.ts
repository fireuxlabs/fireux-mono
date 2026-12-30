// packages/extensions/fireux-properties/entities/Property/server/update.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { PropertyRead, PropertyUpdate } from '../shared/property.model'
import { readPropertyDetail } from './read'

export async function updateProperty(db: Firestore, id: string, input: PropertyUpdate): Promise<PropertyRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Property ID' })
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })

  await updateEntityDocument(db.collection('properties').doc(id), result.changes)
  return readPropertyDetail(db, id)
}
