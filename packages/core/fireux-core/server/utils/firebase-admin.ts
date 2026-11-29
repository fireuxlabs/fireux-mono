import { applicationDefault, getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { createError, setResponseHeader, type H3Event } from 'h3'

export function isProvisioningTarget(event: H3Event) {
  const { projectId, databaseId, emulatorProjectId } = useRuntimeConfig(event).firebase
  return import.meta.dev && projectId.startsWith('demo-') &&
    projectId === emulatorProjectId && databaseId === 'user-provisioning'
}

export function getRuntimeFirebase(event: H3Event) {
  const { projectId, databaseId, emulatorProjectId, liveReads, developmentDatabase } = useRuntimeConfig(event).firebase
  const emulatorHost = process.env.FIRESTORE_EMULATOR_HOST
  const port = Number(/^127\.0\.0\.1:(\d{1,5})$/.exec(emulatorHost ?? '')?.[1])
  const emulator = projectId.startsWith('demo-') && projectId === emulatorProjectId &&
    Number.isInteger(port) && port >= 1 && port <= 65535
  const live = import.meta.dev && liveReads === true && emulatorHost === undefined &&
    /^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(projectId) && !projectId.startsWith('demo-')

  if (!(emulator || live) || !/^(\(default\)|[a-z][a-z0-9-]{2,62})$/.test(databaseId)) {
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
