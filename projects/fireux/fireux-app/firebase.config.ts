// projects/fireux/fireux-app/firebase.config.ts
import type { FirebaseOptions } from 'firebase/app'

const projectId = 'fireux-2005'
const databaseId = 'fireux'

const browser = {
  projectId,
  apiKey: 'AIzaSyBXQzbWwcOCMyBEVn1plDVJAofmalenLM4',
  authDomain: 'fireux-2005.firebaseapp.com',
} satisfies FirebaseOptions

export const firebase = { projectId, databaseId, liveReads: false }
export const firebaseClient = { ...browser, databaseId }
