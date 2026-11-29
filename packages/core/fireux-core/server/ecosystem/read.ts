import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { isFirestoreDocumentId } from '../utils/firestore-document-id'
import { toEcosystemResponse } from '../utils/to-ecosystem-response'

export async function readEcosystemDetail(
  db: Firestore,
  id: string,
) {
  if (!isFirestoreDocumentId(id)) {
    throw createError({ statusCode: 503, statusMessage: 'Ecosystem is not configured' })
  }

  const snapshot = await db.collection('ecosystems').doc(id).get()
  const ecosystem = toEcosystemResponse(snapshot.id, snapshot.data())
  if (ecosystem?.status !== 'active') {
    throw createError({ statusCode: 404, statusMessage: 'Ecosystem not found' })
  }

  return { ...ecosystem, status: ecosystem.status }
}
