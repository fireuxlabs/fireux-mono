// packages/core/fireux-core/app/composables/useFirestoreClient.ts
import { initializeFirestore } from 'firebase/firestore'
import { useFirebaseApp } from 'vuefire'
import { isFirestoreDatabaseId } from '../../shared/firebase-target'

export function useFirestoreClient() {
  if (import.meta.server) throw new Error('Firestore client is only available in the browser')

  const { firebaseClient } = useRuntimeConfig().public as { firebaseClient?: { databaseId?: unknown } }
  const databaseId = firebaseClient?.databaseId
  if (typeof databaseId !== 'string' || !isFirestoreDatabaseId(databaseId)) {
    throw new Error('Invalid Firestore browser database target')
  }

  return initializeFirestore(useFirebaseApp(), {}, databaseId)
}
