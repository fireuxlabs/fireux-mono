// tools/ide/firestore-server.test.mjs
import assert from 'node:assert/strict'
import test from 'node:test'
import { getAuth } from 'firebase-admin/auth'
import { getFirebaseAdminApp } from '../../packages/core/fireux-core/server/utils/firebase-admin.ts'
import { isFirestoreDocumentId } from '../../packages/core/fireux-core/server/utils/firestore-document-id.ts'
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
  for (const databaseId of [undefined, '', '  ']) {
    firebase.databaseId = databaseId
    assert.throws(() => useFirestoreServer(event), { statusCode: 503 })
  }
  firebase.databaseId = 'misebox'
  firebase.projectId = ''
  assert.throws(() => useFirestoreServer(event), { statusCode: 503 })
})

test('missing bearer credentials are rejected before Firebase acquisition', async () => {
  await assert.rejects(requireFirebaseUser({ node: { req: { headers: {} } } }), { statusCode: 401 })
})

test('token verification distinguishes an invalid sign-in from a service failure', async (t) => {
  const event = {
    config: { firebase: { projectId: 'misebox-78f9c' } },
    node: { req: { headers: { authorization: 'Bearer token' } } },
  }
  const auth = getAuth(getFirebaseAdminApp(event))
  let code = 'auth/id-token-revoked'
  t.mock.method(auth, 'verifyIdToken', async (token, checkRevoked) => {
    assert.equal(token, 'token')
    assert.equal(checkRevoked, true)
    throw Object.assign(new Error('Verification failed'), { code })
  })
  await assert.rejects(requireFirebaseUser(event), { statusCode: 401 })
  code = 'auth/internal-error'
  await assert.rejects(requireFirebaseUser(event), { statusCode: 503 })
})

test('a Firestore document ID is checked as supplied', () => {
  for (const id of ['', ' ', ' padded', 'padded ', '.', '..', 'nested/path', '__reserved__', 'é'.repeat(751)]) {
    assert.equal(isFirestoreDocumentId(id), false, JSON.stringify(id))
  }
  assert.equal(isFirestoreDocumentId('two words'), true)
  assert.equal(isFirestoreDocumentId('é'.repeat(750)), true)
})
