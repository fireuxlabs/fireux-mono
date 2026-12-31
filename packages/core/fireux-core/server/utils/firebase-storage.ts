// packages/core/fireux-core/server/utils/firebase-storage.ts
import { getStorage } from 'firebase-admin/storage'
import { createError, type H3Event } from 'h3'
import { getFirebaseAdminApp, requireFirebaseEmulators } from './firebase'

export function useStorageBucket(event: H3Event) {
  requireFirebaseEmulators(event)
  const host = '127.0.0.1:28193'
  const { FIREBASE_STORAGE_EMULATOR_HOST, STORAGE_EMULATOR_HOST } = process.env
  const config = useRuntimeConfig(event).firebase
  const name = `${config.projectId}.firebasestorage.app`
  if (FIREBASE_STORAGE_EMULATOR_HOST !== host ||
    (STORAGE_EMULATOR_HOST !== undefined && STORAGE_EMULATOR_HOST !== `http://${host}`) ||
    ('storageBucket' in config && config.storageBucket !== name)) throw createError({ statusCode: 503 })

  const app = getFirebaseAdminApp(event)
  if (app.options.storageBucket && app.options.storageBucket !== name) throw createError({ statusCode: 503 })
  const bucket = getStorage(app).bucket(name)
  if (bucket.storage.apiEndpoint !== `http://${host}`) throw createError({ statusCode: 503 })
  return bucket
}
