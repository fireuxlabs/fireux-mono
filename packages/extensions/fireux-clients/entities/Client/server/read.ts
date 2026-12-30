// packages/extensions/fireux-clients/entities/Client/server/read.ts
import type { DocumentSnapshot } from 'firebase-admin/firestore'
import type { ClientRead } from '../shared/client.model'

export function toClientRead(doc: DocumentSnapshot): ClientRead | undefined {
  const { name, description } = doc.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: doc.id, name, description }
}

export const {
  readCollection: readClientCollection,
  readDetail: readClientDetail,
} = createEntityReader('clients', ['name', 'description'], toClientRead)
