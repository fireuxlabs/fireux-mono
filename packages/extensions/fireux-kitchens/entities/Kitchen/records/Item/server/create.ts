// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/server/create.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { projectKitchen, readKitchen } from '../../../server/read'
import { projectItem } from '../shared/item.model'
import { readItemInput } from './input'

export async function createItem(
  reference: DocumentReference,
  uid: string,
  readInput: () => Promise<unknown>,
) {
  const item = reference.collection('items').doc()
  return reference.firestore.runTransaction(async (transaction) => {
    const kitchen = await readKitchen(reference, uid, transaction)
    if (!projectKitchen(kitchen)) throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })

    const { name, description = '', item_kind } = readItemInput(await readInput())
    if (!name) throw createError({ statusCode: 400, statusMessage: 'Enter an Item name.' })
    if (!item_kind) throw createError({ statusCode: 400, statusMessage: 'Choose an Item category.' })

    const fields = { name, description, item_kind }
    transaction.create(item, fields)
    return projectItem(item.id, fields)
  })
}
