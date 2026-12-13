// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/server/update.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { readKitchen } from '../../../server/read'
import { readItemInput } from './input'
import { projectItem } from '../shared/item.model'

export async function updateItem(reference: DocumentReference, uid: string, id: string, input: unknown) {
  const changes = readItemInput(input)
  const item = reference.collection('items').doc(id)

  return reference.firestore.runTransaction(async (transaction) => {
    await readKitchen(reference, uid, transaction)
    const stored = (await transaction.get(item)).data()
    if (!stored) throw createError({ statusCode: 404, statusMessage: 'Item not found' })
    if (stored.kitchen_id != null && stored.kitchen_id !== reference.id) {
      throw createError({ statusCode: 409, statusMessage: 'The stored Item belongs to another Kitchen.' })
    }

    transaction.update(item, changes)
    return projectItem(id, { ...stored, ...changes })
  })
}
