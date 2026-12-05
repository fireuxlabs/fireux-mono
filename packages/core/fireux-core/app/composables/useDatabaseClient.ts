import { initializeFirestore } from 'firebase/firestore'
import { isFirestoreDatabaseId, loopbackPort } from '../../shared/firebase-target'
import { getFirebaseClientApp } from '../utils/firebase-client'

export function useDatabaseClient() {
  const config = useRuntimeConfig().public.firebaseClient
  const { databaseId, environment, firestoreEmulatorHost, emulatorUrl } = config
  const emulator = environment === 'emulator'
  const port = loopbackPort(firestoreEmulatorHost)
  if (!isFirestoreDatabaseId(databaseId) ||
    (emulator ? !port : Boolean(firestoreEmulatorHost || emulatorUrl))) {
    throw new Error('Invalid Firestore browser database target')
  }

  const app = getFirebaseClientApp(config)
  // Set the endpoint at initialization so repeated acquisition cannot retarget an existing instance.
  return initializeFirestore(app, emulator ? { host: `127.0.0.1:${port}`, ssl: false } : {}, databaseId)
}
