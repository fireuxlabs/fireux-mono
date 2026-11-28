import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { EcosystemDocument } from '../models/ecosystem.model'
import { isFirestoreDocumentId } from '../../utils/firestore-document-id'

function publicUrl(value: unknown): string | undefined {
  if (typeof value !== 'string') return

  const url = URL.parse(value)
  if (url && (url.protocol === 'https:' || url.protocol === 'http:') &&
    !url.username && !url.password) return value
}

export async function readEcosystemDetail(
  db: Firestore,
  id: string,
) {
  if (!isFirestoreDocumentId(id)) {
    throw createError({ statusCode: 503, statusMessage: 'Ecosystem is not configured' })
  }

  const snapshot = await db.collection('ecosystems').doc(id).get()
  const data = snapshot.data()
  if (data?.status !== 'active' || typeof data.name !== 'string' || !data.name.trim()) {
    throw createError({ statusCode: 404, statusMessage: 'Ecosystem not found' })
  }

  return {
    id: snapshot.id,
    name: data.name,
    status: 'active',
    description: typeof data.description === 'string' ? data.description : undefined,
    image_url: publicUrl(data.image_url),
    website_url: publicUrl(data.website_url),
  } satisfies Partial<EcosystemDocument> & { id: string }
}
