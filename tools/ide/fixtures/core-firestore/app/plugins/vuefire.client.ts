// tools/ide/fixtures/core-firestore/app/plugins/vuefire.client.ts
import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, getAuth } from 'firebase/auth'
import { connectFirestoreEmulator, initializeFirestore } from 'firebase/firestore'
import { VueFire, VueFireAuthOptionsFromAuth } from 'vuefire'

export default defineNuxtPlugin(({ vueApp }) => {
  if (!import.meta.dev) return

  const { projectId, apiKey, databaseId, firestoreEmulatorHost, emulatorUrl } = useRuntimeConfig().public.fixtureFirebase
  const app = initializeApp({ projectId, apiKey }, 'fixture-auth')
  const database = initializeFirestore(app, {}, databaseId)
  const port = Number(firestoreEmulatorHost.split(':')[1])
  connectFirestoreEmulator(database, '127.0.0.1', port)
  const auth = getAuth(app)
  connectAuthEmulator(auth, emulatorUrl, { disableWarnings: true })
  vueApp.use(VueFire, { firebaseApp: app, modules: [VueFireAuthOptionsFromAuth({ auth })] })

  return { provide: { fixtureFirestore: database } }
})
