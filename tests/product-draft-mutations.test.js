// tests/product-draft-mutations.test.js
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { registerHooks } from 'node:module'
import { test } from 'node:test'
import { deleteApp } from 'firebase-admin/app'
import { GrpcStatus } from 'firebase-admin/firestore'
import { createApp, createRouter, toPlainHandler } from 'h3'

const projectId = 'demo-fireux-entities'
test('Product managers can write only their own App’s drafts', {
  skip: process.env.GCLOUD_PROJECT !== projectId && 'Requires the isolated Entity emulators',
}, async t => {
  assert.equal(process.env.FIREBASE_AUTH_EMULATOR_HOST, '127.0.0.1:28191')
  assert.equal(process.env.FIRESTORE_EMULATOR_HOST, '127.0.0.1:28192')
  const hooks = registerHooks({
    resolve(name, context, next) {
      return next(context.parentURL?.endsWith('.ts') && name.startsWith('.') && !name.endsWith('.ts')
        ? name + '.ts' : name, context)
    },
  })
  t.after(() => hooks.deregister())
  const core = '../packages/core/fireux-core/'
  const { getFirebaseAdminApp, requireFirebaseEmulators, useFirestoreServer } = await import(core + 'server/utils/firebase.ts')
  const { requireFirebaseUser } = await import(core + 'server/utils/firebase-auth.ts')
  const { isFirestoreDocumentId } = await import(core + 'shared/utils/firestore-document-id.ts')
  const appId = 'sample-catalogue'
  const config = {
    firebase: { projectId, databaseId: 'draft-' + randomUUID().slice(0, 12) },
    public: { fireux: { appId } }, fireux: { ecosystemId: 'example' },
  }
  const globals = { requireFirebaseEmulators, requireFirebaseUser, useFirestoreServer, isFirestoreDocumentId, useRuntimeConfig: () => config }
  for (const [key, value] of Object.entries(globals)) {
    assert.equal(Object.hasOwn(globalThis, key), false)
    globalThis[key] = value
    t.after(() => { delete globalThis[key] })
  }
  const host = requireFirebaseEmulators({})
  const db = useFirestoreServer({})
  const admin = getFirebaseAdminApp({})
  t.after(async () => { await db.terminate(); await deleteApp(admin) })
  const base = '../packages/extensions/fireux-products/server/api/product/'
  const router = createRouter()
  router.post('/api/product', (await import(base + 'index.post.ts')).default)
  router.patch('/api/product/:id', (await import(base + '[id].patch.ts')).default)
  router.get('/api/product', (await import(base + 'index.get.ts')).default)
  router.get('/api/product/:id', (await import(base + '[id].get.ts')).default)
  router.delete('/api/product/:id', (await import(base + '[id].delete.ts')).default)
  const handle = toPlainHandler(createApp().use(router))
  const response = await fetch(host + '/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo', {
    method: 'POST', redirect: 'error', headers: { 'content-type': 'application/json' }, body: '{"returnSecureToken":true}',
  })
  assert.equal(response.status, 200)
  const { localId, idToken } = await response.json()
  async function api(method, id, status, body, token = idToken) {
    const result = await handle({
      method, path: '/api/product' + (id ? '/' + encodeURIComponent(id) : ''),
      headers: { 'content-type': 'application/json', authorization: token ? 'Bearer ' + token : '' },
      body: JSON.stringify(body),
    })
    assert.equal(result.status, status, method + ' ' + id)
    if (status === 201 || status === 200) return JSON.parse(result.body)
  }
  const input = { name: ' Example ', kind: 'concept' }
  config.firebase.projectId = 'demo-mismatch'
  await api('POST', '', 503, input)
  await api('PATCH', 'example', 503, input)
  config.firebase.projectId = projectId
  await api('POST', '', 401, input, '')
  await api('POST', '', 404, input)
  const app = db.doc('apps/' + appId)
  const member = app.collection('users').doc(localId)
  await app.create({ status: 'active', ecosystem_id: 'example', role: 'global' })
  await db.doc('apps/other/users/' + localId).create({ role: 'admin' })
  await api('POST', '', 403, input)
  await member.create({ role: 'member', canManageProducts: 'true' })
  await api('POST', '', 403, input)
  await member.update({ role: 'admin' })
  for (const extra of [{ source_app_id: 'other' }, { status: 'published' }, { price: 10 }, { uid: localId }]) {
    await api('POST', '', 400, { ...input, ...extra })
  }
  const draft = await api('POST', '', 201, input)
  assert.deepEqual(draft, { id: draft.id, name: 'Example', kind: 'concept', description: '', status: 'draft' })
  const target = db.doc('products/' + draft.id)
  assert.deepEqual((await target.get()).data(), { name: 'Example', kind: 'concept', description: '', status: 'draft', source_app_id: appId })
  const change = { description: ' Updated ', kind: 'product' }
  await member.set({ canManageProducts: true })
  await target.update({ category: 'Keep' })
  await api('PATCH', draft.id, 401, change, '')
  await api('PATCH', 'bad/id', 404, change)
  await api('PATCH', 'missing', 404, change)
  await api('PATCH', draft.id, 400, { status: 'published' })
  await api('PATCH', draft.id, 400, { source_app_id: 'other' })
  await api('PATCH', draft.id, 400, {})
  assert.deepEqual(await api('PATCH', draft.id, 200, change), { ...draft, description: 'Updated', kind: 'product' })
  assert.equal((await target.get()).get('category'), 'Keep')
  await db.doc('products/foreign').create({ ...input, status: 'draft', source_app_id: 'other' })
  await db.doc('products/live').create({ ...input, status: 'published', source_app_id: appId })
  await api('PATCH', 'foreign', 404, change)
  await api('PATCH', 'live', 404, change)
  await api('DELETE', draft.id, 503)
  await api('GET', draft.id, 404, undefined, '')
  assert.deepEqual((await api('GET', '', 200, undefined, '')).map(row => row.id), ['live'])

  // Revoke the grant between transaction attempts, after the initial write was staged.
  const run = db.runTransaction.bind(db)
  let attempts = 0
  db.runTransaction = fn => run(async transaction => {
    if (++attempts === 2) await member.set({ role: 'member' })
    const result = await fn(transaction)
    if (attempts === 1) throw Object.assign(new Error('Retry'), { code: GrpcStatus.ABORTED })
    return result
  })
  await api('PATCH', draft.id, 403, { name: 'Revoked' })
  assert.equal(attempts, 2)
  assert.equal((await target.get()).get('name'), 'Example')
})
