// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/server/update.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { projectKitchen, readKitchen } from '../../../server/read'
import { readItemInput } from './input'
import { projectItem } from '../shared/item.model'

export async function updateItem(
  reference: DocumentReference,
  uid: string,
  readInput: () => Promise<{ id: string; input: unknown }>,
) {
  return reference.firestore.runTransaction(async (transaction) => {
    const kitchen = await readKitchen(reference, uid, transaction)
    if (!projectKitchen(kitchen)) throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })

    const { id, input } = await readInput()
    const changes = readItemInput(input)
    const item = reference.collection('items').doc(id)
    const stored = (await transaction.get(item)).data()
    if (!stored) throw createError({ statusCode: 404, statusMessage: 'Item not found' })
    if (stored.kitchen_id != null && stored.kitchen_id !== reference.id) {
      throw createError({ statusCode: 409, statusMessage: 'The stored Item belongs to another Kitchen.' })
    }

    transaction.update(item, changes)
    return projectItem(id, { ...stored, ...changes })
  })
}
