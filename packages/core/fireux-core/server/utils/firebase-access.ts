// packages/core/fireux-core/server/utils/firebase-access.ts
import { createError, type H3Event } from 'h3'
import { isFirebaseProjectId, isFirestoreDatabaseId, loopbackPort } from '../../shared/firebase-target'

type FirebaseTarget = {
  projectId?: string
  databaseId?: string
  liveReads?: boolean
  emulatorProjectId?: string
}

function configuredTarget(event: H3Event): FirebaseTarget {
  return (useRuntimeConfig(event).firebase as FirebaseTarget | undefined) ?? {}
}

export function isProvisioningTarget(event: H3Event) {
  const { projectId, databaseId, emulatorProjectId } = configuredTarget(event)
  return import.meta.dev && projectId?.startsWith('demo-') === true &&
    projectId === emulatorProjectId && databaseId === 'user-provisioning'
}

export function requireFirebaseTarget(event: H3Event, verifyAuth = false) {
  const { projectId, databaseId, liveReads, emulatorProjectId } = configuredTarget(event)
  if (!projectId || !isFirebaseProjectId(projectId) || !databaseId || !isFirestoreDatabaseId(databaseId)) {
    throw createError({ statusCode: 503, statusMessage: 'Firebase target is not configured' })
  }

  const firestoreHost = process.env.FIRESTORE_EMULATOR_HOST
  const authHost = process.env.FIREBASE_AUTH_EMULATOR_HOST
  // Unmigrated Apps and fixtures must explicitly configure matching loopback targets.
  const legacyEmulator = projectId.startsWith('demo-') && projectId === emulatorProjectId &&
    Boolean(loopbackPort(firestoreHost)) && (!verifyAuth || Boolean(loopbackPort(authHost)))
  const hostedRead = import.meta.dev && liveReads === true &&
    firestoreHost === undefined && authHost === undefined && !projectId.startsWith('demo-')

  if (!legacyEmulator && !hostedRead) {
    throw createError({ statusCode: 503, statusMessage: 'Firebase target is unavailable' })
  }

  return { projectId, databaseId }
}
