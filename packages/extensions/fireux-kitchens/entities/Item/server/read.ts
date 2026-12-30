// packages/extensions/fireux-kitchens/entities/Item/server/read.ts
import type { DocumentReference, DocumentSnapshot } from 'firebase-admin/firestore'
import { createError } from 'h3'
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

export async function readItemCollection(reference: DocumentReference): Promise<ItemRead[]> {
  const { docs } = await reference.collection('items')
    .select(...itemFields).get()
  return docs.flatMap(doc => readScopedItem(doc, reference.id) ?? [])
}

export async function readItemDetail(reference: DocumentReference, id: string) {
  const item = reference.collection('items').doc(id)
  const [snapshot] = await reference.firestore.getAll(item, { fieldMask: itemFields })
  const record = snapshot && readScopedItem(snapshot, reference.id)
  if (!record) throw createError({ statusCode: 404 })
  return record
}
