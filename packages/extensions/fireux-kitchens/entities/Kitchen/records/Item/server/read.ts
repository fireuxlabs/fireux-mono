// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/server/read.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { isItemCategory, type KitchenItem } from '../shared/item.model'

export function projectItem(id: string, fields?: Record<string, unknown>): KitchenItem | null {
  const { name, description, category, image } = fields ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return null
  const url = typeof image === 'string' ? URL.parse(image) : null
  return {
    id, name, description, available: fields?.available !== false,
    ...(isItemCategory(category) && { category }),
    ...(url?.protocol === 'https:' && !url.username && !url.password && { image: url.href }),
  }
}

export async function readItemCollection(reference: DocumentReference) {
  const { docs } = await reference.collection('items').select('name', 'description', 'category', 'image', 'available').get()
  return docs.flatMap(doc => projectItem(doc.id, doc.data()) ?? [])
}

export async function readItemDetail(reference: DocumentReference, id: string) {
  const snapshot = await reference.collection('items').doc(id).get()
  return projectItem(snapshot.id, snapshot.data())
}
