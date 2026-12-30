// packages/extensions/fireux-properties/entities/Property/server/update.ts
import { GrpcStatus, type Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { PropertyRead, PropertyUpdate } from '../shared/property.model'
import { readPropertyDetail } from './read'

export async function updateProperty(db: Firestore, id: string, input: PropertyUpdate): Promise<PropertyRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Property ID' })
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })

  try {
    await db.collection('properties').doc(id).update(result.changes)
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === GrpcStatus.NOT_FOUND) {
      throw createError({ statusCode: 404 })
    }
    throw error
  }

  return readPropertyDetail(db, id)
}
