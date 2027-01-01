// packages/core/fireux-core/server/utils/firebase-storage.ts
import { getStorage } from 'firebase-admin/storage'
import { createError, type H3Event } from 'h3'
import { getFirebaseAdminApp, requireFirebaseEmulators } from './firebase'

export function useStorageBucket(event: H3Event) {
  const host = '127.0.0.1:28193'
  const { FIREBASE_STORAGE_EMULATOR_HOST, STORAGE_EMULATOR_HOST } = process.env
  const config = useRuntimeConfig(event).firebase
  const app = getFirebaseAdminApp(event)
  const project = config.projectId
  const name = `${project}.firebasestorage.app`
  const configured = 'storageBucket' in config ? config.storageBucket : app.options.storageBucket
  if (!project.startsWith('demo-') && !process.env.FIREBASE_AUTH_EMULATOR_HOST && !process.env.FIRESTORE_EMULATOR_HOST &&
    FIREBASE_STORAGE_EMULATOR_HOST === undefined && STORAGE_EMULATOR_HOST === undefined) {
    const bucket = configured ?? name
    if ((bucket !== name && bucket !== `${project}.appspot.com`) ||
      (app.options.storageBucket && app.options.storageBucket !== bucket)) throw createError({ statusCode: 503 })
    return getStorage(app).bucket(bucket)
  }

  requireFirebaseEmulators(event)
  if (FIREBASE_STORAGE_EMULATOR_HOST !== host ||
    (STORAGE_EMULATOR_HOST !== undefined && STORAGE_EMULATOR_HOST !== `http://${host}`) ||
    ('storageBucket' in config && config.storageBucket !== name)) throw createError({ statusCode: 503 })

  if (app.options.storageBucket && app.options.storageBucket !== name) throw createError({ statusCode: 503 })
  const bucket = getStorage(app).bucket(name)
  if (bucket.storage.apiEndpoint !== `http://${host}`) throw createError({ statusCode: 503 })
  return bucket
}
