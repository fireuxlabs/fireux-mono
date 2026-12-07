// packages/core/fireux-core/server/utils/firebase-admin.ts
import { getApps, initializeApp } from 'firebase-admin/app'
import { createError, type H3Event } from 'h3'

export function getFirebaseAdminApp(event: H3Event) {
  const projectId = useRuntimeConfig(event).firebase?.projectId
  if (typeof projectId !== 'string' || !projectId.trim()) {
    throw createError({ statusCode: 503, statusMessage: 'Firebase project is not configured' })
  }

  const name = `fireux-admin:${projectId}`
  return getApps().find(app => app.name === name) ?? initializeApp({ projectId }, name)
}
