// packages/core/fireux-core/entities/App/server/read.ts
import type { DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import { createError, type H3Event } from 'h3'
import { isFirestoreDocumentId } from '../../../shared/utils/firestore-document-id'
import { useFirestoreServer } from '../../../server/utils/firebase'
import { createEntityReader } from '../../../server/utils/firebase-read'
import type { AppRead } from '../shared/app.model'

function toAppRead(doc: DocumentSnapshot): AppRead | undefined {
  const { name, description } = doc.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: doc.id, name, description }
}

export const {
  readCollection: readAppCollection,
} = createEntityReader('apps', ['name', 'description'], toAppRead)

export function isEntityType(value: unknown): value is string {
  return typeof value === 'string' && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(value)
}

export async function requireActiveApp(event: H3Event, transaction?: Transaction) {
  return (await readActiveApp(event, transaction)).ref
}

export async function readActiveApp(event: H3Event, transaction?: Transaction) {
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
    if (data.role === 'standalone') return snapshot
    if (ecosystemId && (data.role === 'global' || data.role === 'tenant')) return snapshot
  }
  throw createError({ statusCode: 404, statusMessage: 'App is unavailable' })
}
