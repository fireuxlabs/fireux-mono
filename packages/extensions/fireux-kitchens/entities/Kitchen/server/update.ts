// packages/extensions/fireux-kitchens/entities/Kitchen/server/update.ts
import { GrpcStatus, type Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { KitchenRead, KitchenUpdate } from '../shared/kitchen.model'
import { readKitchenDetail } from './read'

export async function updateKitchen(db: Firestore, id: string, input: KitchenUpdate): Promise<KitchenRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Kitchen ID' })
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })

  try {
    await db.collection('kitchens').doc(id).update(result.changes)
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === GrpcStatus.NOT_FOUND) {
      throw createError({ statusCode: 404 })
    }
    throw error
  }

  return readKitchenDetail(db, id)
}
