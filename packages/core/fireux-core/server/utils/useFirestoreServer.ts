// packages/core/fireux-core/server/utils/useFirestoreServer.ts
import { getFirestore } from 'firebase-admin/firestore'
import type { H3Event } from 'h3'
import { getFirebaseAdminApp } from './firebase-admin'
import { requireFirebaseTarget } from './firebase-access'

export function useFirestoreServer(event: H3Event) {
  const { projectId, databaseId } = requireFirebaseTarget(event)
  const app = getFirebaseAdminApp(projectId)
  return databaseId === '(default)' ? getFirestore(app) : getFirestore(app, databaseId)
}
