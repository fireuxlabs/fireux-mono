// packages/core/fireux-core/entities/App/server/read.ts
import type { Transaction } from 'firebase-admin/firestore'
import { createError, type H3Event } from 'h3'
import { isFirestoreDocumentId } from '../../../server/utils/firestore-document-id'
import { useFirestoreServer } from '../../../server/utils/firebase'

export async function requireActiveApp(event: H3Event, transaction?: Transaction) {
  const config = useRuntimeConfig(event)
  const appId = config.public.fireux?.appId
  if (!isFirestoreDocumentId(appId) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  const app = useFirestoreServer(event).collection('apps').doc(appId)
  const ecosystemId = config.fireux?.ecosystemId?.trim() || undefined
  const snapshot = transaction ? await transaction.get(app) : await app.get()
  const data = snapshot.data()

  if (data?.status === 'active' && data.ecosystem_id === ecosystemId) {
    if (data.role === 'standalone') return app
    if (ecosystemId && (data.role === 'global' || data.role === 'tenant')) return app
  }
  throw createError({ statusCode: 404, statusMessage: 'App is unavailable' })
}
