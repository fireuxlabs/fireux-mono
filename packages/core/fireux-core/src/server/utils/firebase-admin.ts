import { getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { createError, type H3Event } from 'h3'

export function getRuntimeFirestore(event: H3Event) {
  const { projectId, databaseId, emulatorProjectId } = useRuntimeConfig(event).firebase
  const port = Number(/^127\.0\.0\.1:(\d{1,5})$/.exec(process.env.FIRESTORE_EMULATOR_HOST ?? '')?.[1])

  if (!projectId.startsWith('demo-') || projectId !== emulatorProjectId ||
    !/^(\(default\)|[a-z][a-z0-9-]{2,62})$/.test(databaseId) ||
    !Number.isInteger(port) || port < 1 || port > 65535) {
    throw createError({ statusCode: 503, statusMessage: 'Firebase emulator is not configured' })
  }

  const name = `fireux-emulator:${projectId}`
  const app = getApps().find(app => app.name === name) ?? initializeApp({ projectId }, name)
  return databaseId === '(default)' ? getFirestore(app) : getFirestore(app, databaseId)
}
