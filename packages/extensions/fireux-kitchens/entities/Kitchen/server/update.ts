// packages/extensions/fireux-kitchens/entities/Kitchen/server/update.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { KitchenRead, KitchenUpdate } from '../shared/kitchen.model'
import { toKitchenRead } from './read'

export async function updateKitchen(db: Firestore, transaction: Transaction, id: string, input: KitchenUpdate): Promise<KitchenRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Kitchen ID' })
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })

  const reference = db.collection('kitchens').doc(id)
  const current = toKitchenRead(await transaction.get(reference))
  if (!current) throw createError({ statusCode: 404 })
  transaction.update(reference, result.changes)
  return { ...current, ...result.changes }
}
