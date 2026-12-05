import { applicationDefault, getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { createError, setResponseHeader, type H3Event } from 'h3'
import { isFirebaseProjectId, isFirestoreDatabaseId, loopbackPort } from '../../shared/firebase-target'

export function isProvisioningTarget(event: H3Event) {
  const { projectId, databaseId, emulatorProjectId } = useRuntimeConfig(event).firebase
  return import.meta.dev && projectId.startsWith('demo-') &&
    projectId === emulatorProjectId && databaseId === 'user-provisioning'
}

function resolveRuntimeFirebase(event: H3Event, emulatorOnly: boolean) {
  const { projectId, databaseId, emulatorProjectId, liveReads, developmentDatabase } = useRuntimeConfig(event).firebase
  const emulatorHost = process.env.FIRESTORE_EMULATOR_HOST
  const emulator = projectId.startsWith('demo-') && projectId === emulatorProjectId &&
    Boolean(loopbackPort(emulatorHost))
  const live = !emulatorOnly && import.meta.dev && liveReads === true && emulatorHost === undefined &&
    !projectId.startsWith('demo-')

  if (!(emulator || live) || !isFirebaseProjectId(projectId) || !isFirestoreDatabaseId(databaseId)) {
    throw createError({ statusCode: 503, statusMessage: 'Firebase emulator is not configured' })
  }

  const name = `fireux-${live ? 'live' : 'emulator'}:${projectId}`
  const app = getApps().find(app => app.name === name) ?? initializeApp(
    live ? { projectId, credential: applicationDefault() } : { projectId },
    name,
  )
  const db = databaseId === '(default)' ? getFirestore(app) : getFirestore(app, databaseId)
  if (import.meta.dev) {
    setResponseHeader(event, 'X-FireUX-Data-Source', JSON.stringify({
      projectId,
      databaseId,
      source: live ? 'live' : 'emulator',
      developmentDatabase: emulator || developmentDatabase === true,
    }))
  }
  return { app, db, emulator }
}

export function getRuntimeFirebase(event: H3Event) {
  return resolveRuntimeFirebase(event, false)
}

export function useDatabaseServer(event: H3Event) {
  return resolveRuntimeFirebase(event, true).db
}
