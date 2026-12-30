// packages/extensions/fireux-properties/entities/Property/server/read.ts
import type { DocumentSnapshot } from 'firebase-admin/firestore'
import type { PropertyRead } from '../shared/property.model'

export function toPropertyRead(doc: DocumentSnapshot): PropertyRead | undefined {
  const { name, description } = doc.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: doc.id, name, description }
}

export const {
  readCollection: readPropertyCollection,
  readDetail: readPropertyDetail,
} = createEntityReader('properties', ['name', 'description'], toPropertyRead)
