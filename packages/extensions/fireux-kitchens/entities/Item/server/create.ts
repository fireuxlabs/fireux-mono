// packages/extensions/fireux-kitchens/entities/Item/server/create.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { readKitchenDetail } from '../../Kitchen/server/read'
import { readItemInput } from './input'

export async function createItem(
  kitchenRef: DocumentReference, transaction: Transaction,
  input: unknown,
) {
  const { reference } = await readKitchenDetail(kitchenRef, transaction)

  const { name, description = '', category, available = true } = readItemInput(input)
  if (!name) throw createError({ statusCode: 400, statusMessage: 'Enter an Item name.' })
  if (!category) throw createError({ statusCode: 400, statusMessage: 'Choose an Item category.' })

  const item = reference.collection('items').doc()
  const fields = { name, description, category, available }
  transaction.create(item, fields)
  return { id: item.id, ...fields }
}
