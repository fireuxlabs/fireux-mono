// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/server/read.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { isItemCategory, type KitchenItem } from '../shared/item.model'

export function projectItem(id: string, fields: Record<string, unknown>): KitchenItem {
  const url = typeof fields.image === 'string' ? URL.parse(fields.image) : null
  return {
    id,
    name: typeof fields.name === 'string' ? fields.name : '',
    description: typeof fields.description === 'string' ? fields.description : '',
    ...(isItemCategory(fields.category) && { category: fields.category }),
    ...(url?.protocol === 'https:' && !url.username && !url.password && { image: url.href }),
  }
}

export async function readItemCollection(reference: DocumentReference) {
  const items = await reference.collection('items').get()
  return items.docs.map(snapshot => projectItem(snapshot.id, snapshot.data()))
}

export async function readItemDetail(reference: DocumentReference, id: string) {
  const item = await reference.collection('items').doc(id).get()
  const fields = item.data()
  return fields ? projectItem(item.id, fields) : null
}
