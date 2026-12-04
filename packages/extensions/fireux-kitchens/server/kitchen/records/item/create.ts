// packages/extensions/fireux-kitchens/server/kitchen/records/item/create.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { requireKitchenOwner } from '../../require-owner'
import { readItemInput } from './input'
import { projectItem } from '../../../../shared/Kitchen/records/Item/item.model'

export async function createItem(reference: DocumentReference, uid: string, input: unknown) {
  const { identity: { name, description }, kind, priceTerms } = readItemInput(input)
  if (!name) throw createError({ statusCode: 400, statusMessage: 'Enter an Item name.' })
  const fields = { name, ...(description && { description }), ...(kind && { item_kind: kind }), ...priceTerms }
  const item = reference.collection('items').doc()
  await reference.firestore.runTransaction(async (transaction) => {
    await requireKitchenOwner(reference, uid, transaction)
    transaction.create(item, fields)
  })
  return projectItem(item.id, fields)
}
