// packages/extensions/fireux-kitchens/entities/Kitchen/server/read.ts
import type { DocumentSnapshot } from 'firebase-admin/firestore'
import type { KitchenRead } from '../shared/kitchen.model'

export function toKitchenRead(doc: DocumentSnapshot): KitchenRead | undefined {
  const { name, description } = doc.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: doc.id, name, description }
}

export const {
  readCollection: readKitchenCollection,
  readDetail: readKitchenDetail,
} = createEntityReader('kitchens', ['name', 'description'], toKitchenRead)
