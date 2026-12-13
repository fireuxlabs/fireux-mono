// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/server/create.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { readKitchen } from '../../../server/read'
import { readItemInput } from './input'

export async function createItem(reference: DocumentReference, uid: string, input: unknown) {
  const { name, description = '' } = readItemInput(input)
  if (!name) throw createError({ statusCode: 400, statusMessage: 'Enter an Item name.' })

  const item = reference.collection('items').doc()
  const fields = { name, description }
  await reference.firestore.runTransaction(async (transaction) => {
    await readKitchen(reference, uid, transaction)
    transaction.create(item, fields)
  })
  return { id: item.id, ...fields }
}
