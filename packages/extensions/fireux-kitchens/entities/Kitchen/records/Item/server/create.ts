// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/server/create.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { requireKitchenManager } from '../../../server/access'
import { readItemInput } from './input'
import { projectItem } from '../shared/item.model'

export async function createItem(reference: DocumentReference, uid: string, input: unknown) {
  const { identity: { name, description }, kind, available, priceTerms } = readItemInput(input)
  if (!name) throw createError({ statusCode: 400, statusMessage: 'Enter an Item name.' })
  const fields = {
    name, ...(description && { description }), ...(kind && { item_kind: kind }),
    ...(available !== undefined && { available }), ...priceTerms,
  }
  const item = reference.collection('items').doc()
  await reference.firestore.runTransaction(async (transaction) => {
    await requireKitchenManager(reference, uid, transaction)
    transaction.create(item, fields)
  })
  return projectItem(item.id, fields)
}
