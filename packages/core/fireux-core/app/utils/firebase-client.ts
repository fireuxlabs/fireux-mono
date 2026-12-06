import { initializeApp } from 'firebase/app'
import { isFirebaseProjectId } from '../../shared/firebase-target'

export type FirebaseClientConfig = {
  environment: string
  projectId: string
  apiKey: string
  appId?: string
  authDomain?: string
  databaseId?: string
  firestoreEmulatorHost?: string
  emulatorUrl?: string
}

export function getFirebaseClientApp(config: FirebaseClientConfig) {
  const { environment, projectId, apiKey, appId, authDomain } = config
  if (typeof projectId !== 'string' || typeof apiKey !== 'string') {
    throw new Error('Invalid Firebase browser application target')
  }
  const demo = projectId.startsWith('demo-')
  const allowed = environment === 'emulator' ? import.meta.dev && demo : environment === 'live' && !demo
  if (!import.meta.client || !allowed || !isFirebaseProjectId(projectId) || !apiKey) {
    throw new Error('Invalid Firebase browser application target')
  }

  return initializeApp({ projectId, apiKey, appId, authDomain }, 'fireux-client')
}
