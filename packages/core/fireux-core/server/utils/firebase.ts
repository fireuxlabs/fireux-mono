// packages/core/fireux-core/server/utils/firebase.ts
import { getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { createError, type H3Event } from 'h3'

export function getFirebaseAdminApp(event: H3Event) {
  const projectId = useRuntimeConfig(event).firebase?.projectId
  if (typeof projectId !== 'string' || !projectId.trim()) {
    throw createError({ statusCode: 503, statusMessage: 'Firebase project is not configured' })
  }

  const name = `fireux-admin:${projectId}`
  return getApps().find(app => app.name === name) ?? initializeApp({ projectId }, name)
}

export function useFirestoreServer(event: H3Event) {
  const databaseId = useRuntimeConfig(event).firebase?.databaseId
  if (typeof databaseId !== 'string' || !databaseId.trim()) {
    throw createError({ statusCode: 503, statusMessage: 'Firestore database is not configured' })
  }
  return getFirestore(getFirebaseAdminApp(event), databaseId)
}
