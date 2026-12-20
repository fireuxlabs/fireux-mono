import type { FirebaseOptions } from 'firebase/app'
import { ecosystemConfig } from 'fireux-fairtrace/ecosystem'

const { projectId, databaseId, apiKey, authDomain } = ecosystemConfig.firebase

export const { ecosystemId } = ecosystemConfig
export const firebase = { projectId, databaseId }
export const firebaseClient = {
  projectId,
  databaseId,
  apiKey,
  authDomain,
  appId: process.env.NUXT_FIREBASE_APP_ID,
} satisfies FirebaseOptions & { databaseId: string }
