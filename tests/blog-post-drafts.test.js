// tests/blog-post-drafts.test.js
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { registerHooks } from 'node:module'
import { test } from 'node:test'
import { deleteApp } from 'firebase-admin/app'
import { GrpcStatus } from 'firebase-admin/firestore'
import { createApp, createRouter, toPlainHandler } from 'h3'

const projectId = 'demo-fireux-entities'
test('BlogPost draft authoring is emulator-only and requires the current App admin', {
  skip: process.env.GCLOUD_PROJECT !== projectId && 'Requires the isolated Entity emulators',
}, async t => {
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
  const { useFirestoreRead } = await import(core + 'server/utils/firebase-read.ts')
  const { isFirestoreDocumentId } = await import(core + 'shared/utils/firestore-document-id.ts')
  const databaseId = 'blog-' + randomUUID().slice(0, 12)
  const config = {
    firebase: { projectId, databaseId }, fireux: { ecosystemId: 'test' },
    public: { fireux: { appId: 'blog-test', role: 'global' } },
    firebaseRead: { target: 'blog-test/' + projectId + '/' + databaseId, origins: ['http://localhost'] },
  }
  const globals = { useRuntimeConfig: () => config, requireFirebaseEmulators, requireFirebaseUser,
    useFirestoreServer, useFirestoreRead, isFirestoreDocumentId }
  for (const [key, value] of Object.entries(globals)) {
    assert.equal(Object.hasOwn(globalThis, key), false)
    globalThis[key] = value
    t.after(() => { delete globalThis[key] })
  }
  const auth = requireFirebaseEmulators({})
  const db = useFirestoreServer({})
  const admin = getFirebaseAdminApp({})
  t.after(async () => { await db.terminate(); await deleteApp(admin) })
  const routes = '../packages/extensions/fireux-blogs/server/api/blog-post/'
  const root = '/api/blog-post'
  const router = createRouter()
    .post(root, (await import(routes + 'index.post.ts')).default)
    .patch(root + '/:id', (await import(routes + '[id].patch.ts')).default)
    .get(root, (await import(routes + 'index.get.ts')).default)
    .get(root + '/:id', (await import(routes + '[id].get.ts')).default)
  const handle = toPlainHandler(createApp().use(router))
  const user = await fetch(auth + '/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo', {
    method: 'POST', redirect: 'error', headers: { 'content-type': 'application/json' }, body: '{"returnSecureToken":true}',
  })
  assert.equal(user.status, 200)
  const { localId, idToken } = await user.json()
  const app = db.doc('apps/blog-test')
  const member = app.collection('users').doc(localId)
  const draft = {
    slug: 'local-draft', title: 'First', content: 'Local example.',
    author: { display_name: 'Editor', id: 'writer', avatar: '' },
    editorial_review: { source_kind: 'human', privacy_reviewed: true, facts_reviewed: true, names_approved: true },
  }
  const ref = db.doc('blogs/' + draft.slug)
  const path = root + '/' + draft.slug
  const write = (method, body, token = idToken) => handle({
    method, path: method === 'POST' ? root : path, body: JSON.stringify(body),
    headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' },
  })
  const get = path => handle({ method: 'GET', path, headers: { host: 'localhost' } })
  config.firebase.projectId = 'demo-wrong'
  assert.equal((await write('POST', draft)).status, 503)
  assert.equal((await write('PATCH', { title: 'Denied' })).status, 503)
  config.firebase.projectId = projectId
  assert.equal((await write('POST', draft, '')).status, 401)
  assert.equal((await write('POST', draft)).status, 404)
  await app.create({ role: 'global', status: 'active', ecosystem_id: 'test' })
  assert.equal((await write('POST', draft)).status, 403)
  await member.set({ role: 'admin' })
  assert.equal((await write('POST', { ...draft, source_app_id: 'other' })).status, 400)
  assert.equal((await write('POST', { ...draft, editorial_review: {} })).status, 400)
  assert.equal((await write('POST', draft)).status, 201)
  assert.equal((await write('POST', draft)).status, 409)
  const before = (await ref.get()).data()
  assert.equal(before.visibility, 'app')
  assert.equal(before.publication_scope, 'app')
  assert.equal(before.source_app_id, app.id)
  assert.equal(before.created.by, localId)
  assert.equal(before.created.app_id, app.id)
  assert.ok(before.created.at.toMillis())
  for (const change of [{ slug: 'other' }, { visibility: 'public' }, { updated: {} }]) {
    assert.equal((await write('PATCH', change)).status, 400)
  }
  assert.equal((await write('PATCH', { title: 'Second' })).status, 200)
  const after = (await ref.get()).data()
  assert.deepEqual(after.created, before.created)
  assert.equal(after.updated.by, localId)
  assert.equal(after.updated.app_id, app.id)
  assert.equal(after.title, 'Second')
  assert.equal(after.content, draft.content)
  assert.equal(after.visibility, 'app')
  const list = await get(root)
  assert.equal(list.status, 200)
  assert.deepEqual(JSON.parse(list.body), [])
  assert.equal((await get(path)).status, 404)
  const run = db.runTransaction.bind(db)
  let attempts = 0
  const retry = t.mock.method(db, 'runTransaction', fn => run(async transaction => {
    if (++attempts === 2) await member.update({ role: 'member' })
    const result = await fn(transaction)
    if (attempts === 1) throw Object.assign(new Error('Retry'), { code: GrpcStatus.ABORTED })
    return result
  }))
  assert.equal((await write('PATCH', { title: 'Denied' })).status, 403)
  assert.equal(attempts, 2)
  retry.mock.restore()
  assert.deepEqual((await ref.get()).data(), after)
  await member.update({ role: 'admin' })
  await ref.update({ source_app_id: 'other' })
  assert.equal((await write('PATCH', { title: 'Denied' })).status, 404)
  await ref.update({ source_app_id: app.id, visibility: 'public' })
  assert.equal((await write('PATCH', { title: 'Denied' })).status, 404)
  assert.equal((await ref.get()).get('title'), 'Second')
})
