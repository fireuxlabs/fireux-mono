// tools/ide/fixtures/core-firestore/app/plugins/vuefire.client.ts
import { initializeApp } from 'firebase/app'
import { connectFirestoreEmulator, initializeFirestore } from 'firebase/firestore'
import { VueFire } from 'vuefire'

export default defineNuxtPlugin(({ vueApp }) => {
  if (!import.meta.dev) return

  const { projectId, apiKey, databaseId, firestoreEmulatorHost } = useRuntimeConfig().public.fixtureFirebase
  const app = initializeApp({ projectId, apiKey }, 'fixture-auth')
  const database = initializeFirestore(app, {}, databaseId)
  const port = Number(firestoreEmulatorHost.split(':')[1])
  connectFirestoreEmulator(database, '127.0.0.1', port)
  vueApp.use(VueFire, { firebaseApp: app })

  return { provide: { fixtureFirestore: database } }
})
