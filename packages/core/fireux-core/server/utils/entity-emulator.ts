// packages/core/fireux-core/server/utils/entity-emulator.ts
import type { Transaction } from 'firebase-admin/firestore'
import { requireActiveApp } from '../../entities/App/server/read'
import { createError, type H3Event } from 'h3'

// This target exists only in the isolated Entity test. No request data selects it.
export function isEntityEmulator(event: H3Event) {
  if (process.env.NODE_ENV !== 'test' || process.env.GCLOUD_PROJECT !== 'demo-fireux-entities' ||
    process.env.FIRESTORE_EMULATOR_HOST !== '127.0.0.1:28192' ||
    process.env.FIREBASE_AUTH_EMULATOR_HOST !== '127.0.0.1:28191') return false

  const { firebase } = useRuntimeConfig(event)
  return firebase?.projectId === 'demo-fireux-entities' && firebase.databaseId === 'entity-mvp'
}

// Keep private test documents under the admitted App and verified Firebase UID.
// No AppUser, membership or Workspace reference is written for a test fixture.
export async function entityEmulatorRoot(event: H3Event, uid: string, transaction?: Transaction) {
  if (!isEntityEmulator(event) || !isFirestoreDocumentId(uid)) throw createError({ statusCode: 403 })
  const app = await requireActiveApp(event, transaction)
  return app.collection('fixtures').doc(uid)
}
