// packages/extensions/fireux-kitchens/entities/Item/server/read.ts
import type { DocumentReference, DocumentSnapshot } from 'firebase-admin/firestore'
import { isItemCategory, type ItemRead } from '../shared/item.model'

export function projectItem(id: string, fields?: Record<string, unknown>): ItemRead | null {
  const { name, description, category, image } = fields ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return null
  const url = typeof image === 'string' ? URL.parse(image) : null
  return {
    id, name, description, available: fields?.available !== false,
    ...(isItemCategory(category) && { category }),
    ...(url?.protocol === 'https:' && !url.username && !url.password && { image: url.href }),
  }
}

export function readScopedItem(snapshot: DocumentSnapshot, kitchenId: string) {
  const fields = snapshot.data()
  if (!isFirestoreDocumentId(snapshot.id)) return null
  if (fields?.kitchen_id != null && fields.kitchen_id !== kitchenId) return null
  return projectItem(snapshot.id, fields)
}

const itemFields = ['name', 'description', 'category', 'image', 'available', 'kitchen_id']

export function readItemCollection(kitchen: DocumentReference) {
  const { readCollection } = createEntityReader(kitchen.collection('items').path, itemFields,
    doc => readScopedItem(doc, kitchen.id) ?? undefined)
  return readCollection(kitchen.firestore)
}

export function readItemDetail(kitchen: DocumentReference, id: string) {
  const { readDetail } = createEntityReader(kitchen.collection('items').path, itemFields,
    doc => readScopedItem(doc, kitchen.id) ?? undefined)
  return readDetail(kitchen.firestore, id)
}
