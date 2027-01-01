// packages/extensions/fireux-kitchens/entities/Item/server/update.ts
import { FieldValue, type DocumentReference, type Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { requireKitchenParent } from '../../Kitchen/server/parent'
import type { ItemPhoto, ItemRead, ItemUpdate } from '../shared/item.model'
import { readItemInput } from './input'
import { projectItem, readScopedItem } from './read'

export async function updateItem(
  kitchen: DocumentReference, transaction: Transaction, id: string, input: ItemUpdate, image?: ItemPhoto | null,
): Promise<ItemRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Item ID' })
  const { photo, ...fields } = input
  if (image === undefined && photo !== undefined) throw createError({ statusCode: 400 })
  const changes = photo && !Object.keys(fields).length ? {} : readItemInput(fields)
  await requireKitchenParent(kitchen, transaction)
  const reference = kitchen.collection('items').doc(id)
  const snapshot = await transaction.get(reference)
  const current = readScopedItem(snapshot, kitchen.id)
  if (!current) throw createError({ statusCode: 404, statusMessage: 'Item not found' })

  if (image !== undefined && (!photo || (snapshot.get('image') != null && !current.image)
    || photo.expected !== (current.imageRevision ?? current.image ?? null))) throw createError({ statusCode: 409 })

  const saved = projectItem(id, {
    ...snapshot.data(), ...changes, ...(image !== undefined && { image }),
  })
  if (!saved) throw createError({ statusCode: 400 })
  transaction.update(reference, {
    ...changes,
    ...(image !== undefined && { image: image ?? FieldValue.delete() }),
  }, { lastUpdateTime: snapshot.updateTime })
  return saved
}
