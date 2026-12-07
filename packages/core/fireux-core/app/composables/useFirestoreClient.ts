// packages/core/fireux-core/app/composables/useFirestoreClient.ts
import { getFirestore } from 'firebase/firestore'
import { useFirebaseApp } from 'vuefire'

export function useFirestoreClient() {
  if (import.meta.server) throw new Error('Firestore client is only available in the browser')

  const { firebaseClient } = useRuntimeConfig().public as { firebaseClient?: { databaseId?: unknown } }
  const databaseId = firebaseClient?.databaseId
  if (typeof databaseId !== 'string' || !databaseId.trim()) {
    throw new Error('Firestore browser database is not configured')
  }

  return getFirestore(useFirebaseApp(), databaseId)
}
