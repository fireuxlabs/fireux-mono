// tools/ide/fixtures/core-firestore/server/utils/get-fixture-firestore.ts
import { getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { createError, type H3Event } from 'h3'

export function getFixtureFirestore(event: H3Event) {
  const { projectId, databaseId } = useRuntimeConfig(event).firebase
  if (projectId !== 'demo-fireux-foundation' ||
    typeof databaseId !== 'string' || !/^[^\s/\\?#]+$/.test(databaseId) ||
    process.env.FIRESTORE_EMULATOR_HOST !== '127.0.0.1:18754') {
    throw createError({ statusCode: 503, statusMessage: 'Fixture emulator required' })
  }

  const name = 'core-firestore-fixture'
  const app = getApps().find(app => app.name === name) ?? initializeApp({ projectId }, name)
  const db = databaseId === '(default)' ? getFirestore(app) : getFirestore(app, databaseId)
  return { app, db }
}
