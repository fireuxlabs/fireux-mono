// projects/misebox/misebox-app/app/plugins/kitchen-item-emulator.client.ts
import { initializeApp } from 'firebase/app'
import { connectFirestoreEmulator, initializeFirestore, memoryLocalCache } from 'firebase/firestore'
import { VueFire } from 'vuefire'

export default defineNuxtPlugin(({ vueApp }) => {
  const { firebaseAuth, kitchenItemEmulatorDatabase } = useRuntimeConfig().public
  if (!import.meta.dev || !kitchenItemEmulatorDatabase) return

  const { emulatorUrl, ...firebase } = firebaseAuth
  if (firebase.projectId !== 'demo-misebox' ||
    emulatorUrl !== 'http://127.0.0.1:21755' ||
    kitchenItemEmulatorDatabase !== 'user-provisioning') {
    throw new Error('Reactive Kitchen Items require the Misebox provisioning emulators')
  }

  // The App's Auth setup uses the same name and Firebase options.
  const app = initializeApp(firebase, 'misebox-auth')
  const db = initializeFirestore(app, { localCache: memoryLocalCache() }, kitchenItemEmulatorDatabase)
  connectFirestoreEmulator(db, '127.0.0.1', 21751)
  vueApp.use(VueFire, { firebaseApp: app })
})
