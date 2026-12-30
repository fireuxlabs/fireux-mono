// packages/extensions/fireux-kitchens/entities/Item/server/create.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { requireKitchenParent } from '../../Kitchen/server/parent'
import type { ItemCreate, ItemRead } from '../shared/item.model'
import { readItemInput } from './input'

export async function createItem(kitchen: DocumentReference, input: ItemCreate): Promise<ItemRead> {
  const { name, description = '', category, available = true } = readItemInput(input)
  if (!name || !category) throw createError({ statusCode: 400, statusMessage: 'Enter an Item name and category.' })

  await requireKitchenParent(kitchen)
  const document = { name, description, category, available }
  const reference = await kitchen.collection('items').add(document)
  return { id: reference.id, ...document }
}
