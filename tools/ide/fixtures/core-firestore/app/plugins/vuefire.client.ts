// tools/ide/fixtures/core-firestore/app/plugins/vuefire.client.ts
import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, getAuth } from 'firebase/auth'
import { connectFirestoreEmulator, initializeFirestore } from 'firebase/firestore'
import { VueFire, VueFireAuthOptionsFromAuth } from 'vuefire'

export default defineNuxtPlugin(({ vueApp }) => {
  if (!import.meta.dev) return

  const { projectId, apiKey, databaseId, firestoreEmulatorHost, emulatorUrl } = useRuntimeConfig().public.fixtureFirebase
  if (projectId !== 'demo-fireux-foundation' ||
    typeof databaseId !== 'string' || !/^[^\s/\\?#]+$/.test(databaseId) ||
    firestoreEmulatorHost !== '127.0.0.1:18754' || emulatorUrl !== 'http://127.0.0.1:19098') {
    throw new Error('Expected the local Core Firestore fixture and its emulators')
  }
  const app = initializeApp({ projectId, apiKey }, 'fixture-auth')
  const database = initializeFirestore(app, {}, databaseId)
  connectFirestoreEmulator(database, '127.0.0.1', 18754)
  const auth = getAuth(app)
  connectAuthEmulator(auth, emulatorUrl, { disableWarnings: true })
  vueApp.use(VueFire, { firebaseApp: app, modules: [VueFireAuthOptionsFromAuth({ auth })] })

  return { provide: { fixtureFirestore: database } }
})
