// packages/core/fireux-core/server/utils/firebase-access.ts
import { createError, type H3Event } from 'h3'
import { isFirebaseProjectId, isFirestoreDatabaseId } from '../../shared/firebase-target'

type FirebaseTarget = { projectId?: string; databaseId?: string; liveReads?: boolean }

// Enable writes only when an exact development target and policy are approved.
export const firebaseWritesAllowed: boolean = false

export function requireFirebaseTarget(event: H3Event) {
  const { projectId, databaseId, liveReads } = (useRuntimeConfig(event).firebase as FirebaseTarget | undefined) ?? {}
  if (!projectId || !isFirebaseProjectId(projectId) || !databaseId || !isFirestoreDatabaseId(databaseId)) {
    throw createError({ statusCode: 503, statusMessage: 'Firebase target is not configured' })
  }

  // Firebase Admin honors these process overrides independently of Nuxt configuration.
  if (!import.meta.dev || liveReads !== true ||
    process.env.FIRESTORE_EMULATOR_HOST !== undefined || process.env.FIREBASE_AUTH_EMULATOR_HOST !== undefined) {
    throw createError({ statusCode: 503, statusMessage: 'Firebase target is unavailable' })
  }

  return { projectId, databaseId }
}
