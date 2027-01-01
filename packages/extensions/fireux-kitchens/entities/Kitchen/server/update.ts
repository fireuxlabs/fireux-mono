// packages/extensions/fireux-kitchens/entities/Kitchen/server/update.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { identityPatch } from 'fireux-workspace/server/identity'
import { kitchenIdentityFields, type KitchenRead, type KitchenUpdate } from '../shared/kitchen.model'
import { toKitchenRead } from './read'

export async function updateKitchen(db: Firestore, transaction: Transaction, id: string, input: KitchenUpdate): Promise<KitchenRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Kitchen ID' })
  const reference = db.collection('kitchens').doc(id)
  const doc = await transaction.get(reference)
  const current = toKitchenRead(doc)
  if (!current) throw createError({ statusCode: 404 })
  const { changes, patch } = identityPatch(input, kitchenIdentityFields, doc)
  transaction.update(reference, patch)
  return { ...current, ...changes }
}
