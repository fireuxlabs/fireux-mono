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
  await requireKitchenParent(kitchen)
  const reference = kitchen.collection('items').doc(id)
  const snapshot = await reference.get()
  if (!readScopedItem(snapshot, kitchen.id)) throw createError({ statusCode: 404, statusMessage: 'Item not found' })

  await reference.update(changes, { lastUpdateTime: snapshot.updateTime })
  return readItemDetail(kitchen, id)
}
