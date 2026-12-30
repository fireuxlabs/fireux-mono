// packages/extensions/fireux-kitchens/entities/Kitchen/server/update.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { KitchenRead, KitchenUpdate } from '../shared/kitchen.model'
import { readKitchenDetail } from './read'

export async function updateKitchen(db: Firestore, id: string, input: KitchenUpdate): Promise<KitchenRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Kitchen ID' })
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })

  await updateEntityDocument(db.collection('kitchens').doc(id), result.changes)
  return readKitchenDetail(db, id)
}
