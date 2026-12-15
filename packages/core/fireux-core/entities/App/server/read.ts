// packages/core/fireux-core/entities/App/server/read.ts
import { createError, type H3Event } from 'h3'
import { isFirestoreDocumentId } from '../../../server/utils/firestore-document-id'
import { useFirestoreServer } from '../../../server/utils/firebase'

export function configuredApp(event: H3Event) {
  const config = useRuntimeConfig(event)
  const appId = config.public.fireux?.appId
  if (!isFirestoreDocumentId(appId) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  const app = useFirestoreServer(event).collection('apps').doc(appId)
  return { app, ecosystemId: config.fireux?.ecosystemId?.trim() || undefined }
}

export function requireActiveApp(data: Record<string, unknown> | undefined, ecosystemId?: string) {
  if (data?.status === 'active' && data.ecosystem_id === ecosystemId) {
    if (data.role === 'standalone') return
    if (ecosystemId && (data.role === 'global' || data.role === 'tenant')) return
  }
  throw createError({ statusCode: 404, statusMessage: 'App is unavailable' })
}
