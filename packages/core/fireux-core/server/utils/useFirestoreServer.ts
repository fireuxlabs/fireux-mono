// packages/core/fireux-core/server/utils/useFirestoreServer.ts
import { getFirestore } from 'firebase-admin/firestore'
import { createError, type H3Event } from 'h3'
import { getFirebaseAdminApp } from './firebase-admin'
import { isFirestoreDatabaseId } from '../../shared/firebase-target'

export function useFirestoreServer(event: H3Event) {
  const databaseId = useRuntimeConfig(event).firebase?.databaseId
  if (typeof databaseId !== 'string' || !isFirestoreDatabaseId(databaseId)) {
    throw createError({ statusCode: 503, statusMessage: 'Firestore database is not configured' })
  }
  return getFirestore(getFirebaseAdminApp(event), databaseId)
}
