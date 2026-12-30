// packages/extensions/fireux-kitchens/entities/Item/server/update.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { requireKitchenParent } from '../../Kitchen/server/parent'
import type { ItemRead, ItemUpdate } from '../shared/item.model'
import { readItemInput } from './input'
import { readScopedItem } from './read'

export async function updateItem(kitchen: DocumentReference, transaction: Transaction, id: string, input: ItemUpdate): Promise<ItemRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Item ID' })
  const changes = readItemInput(input)
  await requireKitchenParent(kitchen, transaction)
  const reference = kitchen.collection('items').doc(id)
  const snapshot = await transaction.get(reference)
  const current = readScopedItem(snapshot, kitchen.id)
  if (!current) throw createError({ statusCode: 404, statusMessage: 'Item not found' })

  transaction.update(reference, changes, { lastUpdateTime: snapshot.updateTime })
  return { ...current, ...changes }
}
