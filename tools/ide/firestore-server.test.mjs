// tools/ide/firestore-server.test.mjs
import assert from 'node:assert/strict'
import test from 'node:test'
import { requireFirebaseUser } from '../../packages/core/fireux-core/server/utils/require-firebase-user.ts'
import { useFirestoreServer } from '../../packages/core/fireux-core/server/utils/useFirestoreServer.ts'

globalThis.useRuntimeConfig = event => event.config

test('server Firestore uses the configured database with the native SDK', () => {
  const firebase = { projectId: 'misebox-78f9c', databaseId: 'misebox' }
  const event = { config: { firebase } }
  const named = useFirestoreServer(event)
  assert.equal(named.databaseId, 'misebox')
  assert.equal(useFirestoreServer(event), named)
  firebase.databaseId = '(default)'
  assert.equal(useFirestoreServer(event).databaseId, '(default)')
  firebase.databaseId = ''
  assert.throws(() => useFirestoreServer(event), { statusCode: 503 })
  firebase.databaseId = 'misebox'
  firebase.projectId = ''
  assert.throws(() => useFirestoreServer(event), { statusCode: 503 })
})

test('missing bearer credentials are rejected before Firebase acquisition', async () => {
  await assert.rejects(requireFirebaseUser({ node: { req: { headers: {} } } }), { statusCode: 401 })
})
