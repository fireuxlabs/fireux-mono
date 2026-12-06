// projects/misebox/baeren-ringgenberg/native/firebase.config.ts
import type { FirebaseOptions } from 'firebase/app'

const projectId = 'misebox-78f9c'
const databaseId = 'misebox'

const browser = {
  projectId,
  apiKey: 'AIzaSyBkWm7VONGZRx74pg2vFbnFyDKjruEwg6M',
  authDomain: 'misebox-78f9c.firebaseapp.com',
} satisfies FirebaseOptions

export const firebase = { projectId, databaseId, liveReads: false }
export const firebaseClient = { ...browser, databaseId }
