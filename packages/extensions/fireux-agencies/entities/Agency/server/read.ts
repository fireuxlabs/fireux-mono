// packages/extensions/fireux-agencies/entities/Agency/server/read.ts
import type { DocumentSnapshot } from 'firebase-admin/firestore'
import type { AgencyRead } from '../shared/agency.model'

export function toAgencyRead(doc: DocumentSnapshot): AgencyRead | undefined {
  const { name, description } = doc.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: doc.id, name, description }
}

export const {
  readCollection: readAgencyCollection,
  readDetail: readAgencyDetail,
} = createEntityReader('agencies', ['name', 'description'], toAgencyRead)
