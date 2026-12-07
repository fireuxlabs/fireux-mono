// packages/core/fireux-core/server/utils/firebase-access.ts
import { createError, type H3Event } from 'h3'
import { isFirebaseProjectId, isFirestoreDatabaseId } from '../../shared/firebase-target'

type FirebaseTarget = {
  projectId?: string
  databaseId?: string
  liveReads?: boolean
  pilot?: { projectId: string; databaseId: string; writes: boolean; publicReads: boolean }
}

// Retained commands outside the explicitly scoped pilot stay gated.
export const firebaseWritesAllowed: boolean = false

function firebaseConfig(event: H3Event) {
  return (useRuntimeConfig(event).firebase as FirebaseTarget | undefined) ?? {}
}

function canRead(config: FirebaseTarget) {
  // Firebase Admin honors these process overrides independently of Nuxt configuration.
  return config.liveReads === true &&
    process.env.FIRESTORE_EMULATOR_HOST === undefined &&
    process.env.FIREBASE_AUTH_EMULATOR_HOST === undefined
}

export function isFirebasePilotReadTarget(event: H3Event) {
  const config = firebaseConfig(event)
  const { projectId, databaseId, pilot } = config
  const browser = useRuntimeConfig(event).public.firebaseClient as
    { projectId?: unknown; databaseId?: unknown } | undefined
  return canRead(config) &&
    Boolean(projectId && isFirebaseProjectId(projectId) && databaseId && databaseId !== '(default)' &&
      isFirestoreDatabaseId(databaseId) && pilot?.projectId === projectId && pilot.databaseId === databaseId &&
      browser?.projectId === projectId && browser.databaseId === databaseId)
}

export function isFirebasePilotWriteTarget(event: H3Event) {
  return isFirebasePilotReadTarget(event) && firebaseConfig(event).pilot?.writes === true
}

export function isFirebasePilotPublicReadTarget(event: H3Event) {
  return isFirebasePilotReadTarget(event) && firebaseConfig(event).pilot?.publicReads === true
}

export function requireFirebaseTarget(event: H3Event) {
  const config = firebaseConfig(event)
  const { projectId, databaseId } = config
  if (!projectId || !isFirebaseProjectId(projectId) || !databaseId || !isFirestoreDatabaseId(databaseId)) {
    throw createError({ statusCode: 503, statusMessage: 'Firebase target is not configured' })
  }

  if (!canRead(config) || (!import.meta.dev && !isFirebasePilotReadTarget(event))) {
    throw createError({ statusCode: 503, statusMessage: 'Firebase target is unavailable' })
  }

  return { projectId, databaseId }
}
