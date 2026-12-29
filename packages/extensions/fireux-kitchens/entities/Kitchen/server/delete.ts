// packages/extensions/fireux-kitchens/entities/Kitchen/server/delete.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { kitchenMenus } from '../../Menu/server/read'
import { readKitchenDetail } from './read'

export async function deleteKitchen(reference: DocumentReference, transaction: Transaction) {
  await readKitchenDetail(reference, transaction)
  const [items, menus] = await Promise.all([
    transaction.get(reference.collection('items').limit(1)),
    transaction.get(kitchenMenus(reference).limit(1)),
  ])
  if (!items.empty || !menus.empty) throw createError({ statusCode: 409, statusMessage: 'Kitchen is in use.' })
  transaction.delete(reference)
}
