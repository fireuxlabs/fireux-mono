// packages/core/fireux-core/app/utils/firebase-client.ts
import { initializeApp, type FirebaseOptions } from 'firebase/app'
import { isFirebaseProjectId } from '../../shared/firebase-target'

export type FirebaseClientConfig = FirebaseOptions & { databaseId: string }

export function getFirebaseClientApp(options: FirebaseOptions) {
  if (!options.projectId || !isFirebaseProjectId(options.projectId) || !options.apiKey) {
    throw new Error('Invalid Firebase browser application target')
  }
  return initializeApp(options, 'fireux-client')
}
