// packages/extensions/fireux-kitchens/entities/Item/server/read.ts
import type { DocumentReference, DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { requireKitchenParent } from '../../Kitchen/server/parent'
import { isItemCategory, type ItemPhoto, type ItemRead } from '../shared/item.model'

function isPhoto(value: unknown): value is ItemPhoto {
  const photo = value as Partial<ItemPhoto> | undefined
  return typeof photo?.revision === 'string' && /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(photo.revision)
    && typeof photo.thumbnail === 'string' && photo.thumbnail.length <= 32768
    && /^data:image\/webp;base64,[A-Za-z0-9+/]+=*$/.test(photo.thumbnail)
}

export function projectItem(id: string, fields?: Record<string, unknown>): ItemRead | null {
  const { name, description, category, image } = fields ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return null
  const url = typeof image === 'string' ? URL.parse(image) : null
  return {
    id, name, description, available: fields?.available !== false,
    ...(isItemCategory(category) && { category }),
    ...(url?.protocol === 'https:' && !url.username && !url.password && { image: url.href }),
    ...(isPhoto(image) && { image: image.thumbnail, imageRevision: image.revision }),
  }
}

export function readScopedItem(snapshot: DocumentSnapshot, kitchenId: string) {
  const fields = snapshot.data()
  if (!isFirestoreDocumentId(snapshot.id)) return null
  if (fields?.kitchen_id != null && fields.kitchen_id !== kitchenId) return null
  return projectItem(snapshot.id, fields)
}

export const itemFields = ['name', 'description', 'category', 'image', 'available', 'kitchen_id']

export async function readItemCollection(kitchen: DocumentReference, transaction: Transaction): Promise<ItemRead[]> {
  await requireKitchenParent(kitchen, transaction)
  const { docs } = await transaction.get(kitchen.collection('items').select(...itemFields))
  return docs.map(doc => readScopedItem(doc, kitchen.id)).filter(item => item !== null)
}

export async function readItemDetail(kitchen: DocumentReference, transaction: Transaction, id: string): Promise<ItemRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Item ID' })
  await requireKitchenParent(kitchen, transaction)
  const [snapshot] = await transaction.getAll(kitchen.collection('items').doc(id), { fieldMask: itemFields })
  const item = snapshot && readScopedItem(snapshot, kitchen.id)
  if (!item) throw createError({ statusCode: 404, statusMessage: 'Item not found' })
  return item
}
