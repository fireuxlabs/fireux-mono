// packages/extensions/fireux-kitchens/entities/Item/server/update.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { requireKitchenParent } from '../../Kitchen/server/parent'
import type { ItemRead, ItemUpdate } from '../shared/item.model'
import { readItemInput } from './input'
import { readItemDetail, readScopedItem } from './read'

export async function updateItem(kitchen: DocumentReference, id: string, input: ItemUpdate): Promise<ItemRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Item ID' })
  const changes = readItemInput(input)
  const reference = kitchen.collection('items').doc(id)

  await kitchen.firestore.runTransaction(async transaction => {
    await requireKitchenParent(kitchen, transaction)
    const snapshot = await transaction.get(reference)
    if (!readScopedItem(snapshot, kitchen.id)) throw createError({ statusCode: 404, statusMessage: 'Item not found' })

    transaction.update(reference, changes, { lastUpdateTime: snapshot.updateTime })
  }, { maxAttempts: 1 })
  return readItemDetail(kitchen, id)
}
