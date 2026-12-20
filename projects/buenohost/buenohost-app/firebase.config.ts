import type { FirebaseOptions } from 'firebase/app'
import { ecosystemConfig } from 'fireux-buenohost/config/firebase/ecosystem.config.ts'

const { projectId, databaseId, apiKey, authDomain } = ecosystemConfig.firebase

export const firebase = { projectId, databaseId }
export const firebaseClient = {
  projectId, databaseId, apiKey, authDomain,
} satisfies FirebaseOptions & { databaseId: string }
