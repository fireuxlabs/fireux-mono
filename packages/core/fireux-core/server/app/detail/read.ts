import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { isFirestoreDocumentId } from '../../utils/firestore-document-id'
import { readAppDocument } from '../read-app-document'

export async function readAppDetail(db: Firestore, ecosystemId: string | undefined, id: unknown) {
  const appId = typeof id === 'string' ? id.trim() : ''
  if (!isFirestoreDocumentId(appId)) {
    throw createError({
      statusCode: 400,
      statusMessage: appId ? 'App id is invalid.' : 'App id is required.',
    })
  }

  const snapshot = await db.collection('apps').doc(appId).get()
  const data = snapshot.data()
  const app = data?.ecosystem_id === ecosystemId && data?.status === 'active'
    ? readAppDocument(data, snapshot.id)
    : null

  if (!app) throw createError({ statusCode: 404, statusMessage: 'App not found' })
  return app
}
