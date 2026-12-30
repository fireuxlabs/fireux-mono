// packages/extensions/fireux-businesses/entities/Business/server/read.ts
import type { DocumentSnapshot } from 'firebase-admin/firestore'
import type { BusinessRead } from '../shared/business.model'

export function toBusinessRead(doc: DocumentSnapshot): BusinessRead | undefined {
  const { name, description } = doc.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: doc.id, name, description }
}

export const {
  readCollection: readBusinessCollection,
  readDetail: readBusinessDetail,
} = createEntityReader('businesses', ['name', 'description'], toBusinessRead)
