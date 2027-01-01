// tests/workspace-logo.test.js
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { registerHooks } from 'node:module'
import { test } from 'node:test'
import { deleteApp } from 'firebase-admin/app'
import { getStorage } from 'firebase-admin/storage'
import { createApp, createRouter, toPlainHandler } from 'h3'

const projectId = 'demo-fireux-entities'
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAIUlEQVR4AYXBAQEAMAiAME7/zt4Esr1ZHCRIkCBBggQJHxtuBAxSsWhBAAAAAElFTkSuQmCC', 'base64')

test('Workspace logos belong to one authorised record and revision', {
  skip: !process.env.FIREBASE_STORAGE_EMULATOR_HOST && 'Requires the isolated Storage emulator',
}, async t => {
  assert.equal(process.env.GCLOUD_PROJECT, projectId)
  assert.equal(process.env.FIRESTORE_EMULATOR_HOST, '127.0.0.1:28192')
  assert.equal(process.env.FIREBASE_AUTH_EMULATOR_HOST, '127.0.0.1:28191')
  assert.equal(process.env.FIREBASE_STORAGE_EMULATOR_HOST, '127.0.0.1:28193')
  assert.equal(process.env.STORAGE_EMULATOR_HOST, 'http://127.0.0.1:28193')
  const hooks = registerHooks({
    resolve(name, context, next) {
      return next(context.parentURL?.endsWith('.ts') && name.startsWith('.') && !name.endsWith('.ts')
        ? name + '.ts' : name, context)
    },
  })
  t.after(() => hooks.deregister())
  const core = '../packages/core/fireux-core/'
  const firebase = await import(core + 'server/utils/firebase.ts')
  const { useStorageBucket } = await import(core + 'server/utils/firebase-storage.ts')
  const { requireFirebaseUser } = await import(core + 'server/utils/firebase-auth.ts')
  const { createEntityReader } = await import(core + 'server/utils/firebase-read.ts')
  const { isFirestoreDocumentId } = await import(core + 'shared/utils/firestore-document-id.ts')
  const config = {
    firebase: { projectId, databaseId: 'logo-' + randomUUID().slice(0, 12) },
    public: { fireux: { appId: 'test-app' } }, fireux: { ecosystemId: 'test' },
  }
  const globals = { ...firebase, useStorageBucket, requireFirebaseUser, createEntityReader, isFirestoreDocumentId, useRuntimeConfig: () => config }
  for (const [key, value] of Object.entries(globals)) {
    assert.equal(Object.hasOwn(globalThis, key), false)
    globalThis[key] = value
    t.after(() => { delete globalThis[key] })
  }

  const db = firebase.useFirestoreServer({})
  const admin = firebase.getFirebaseAdminApp({})
  const bucket = getStorage(admin).bucket(projectId + '.firebasestorage.app')
  const objects = async () => (await bucket.getFiles({ prefix: db.databaseId + '/' }))[0].map(file => file.name)
  t.after(async () => { await db.terminate(); await deleteApp(admin) })
  const signup = await fetch('http://127.0.0.1:28191/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo', {
    method: 'POST', redirect: 'error', headers: { 'content-type': 'application/json' }, body: '{"returnSecureToken":true}',
  })
  const { localId, idToken } = await signup.json()
  const app = db.doc('apps/test-app')
  await app.create({ status: 'active', role: 'global', ecosystem_id: 'test' })
  const member = app.collection('users').doc(localId)
  const collections = { business: 'businesses', client: 'clients', kitchen: 'kitchens', portfolio: 'portfolios', project: 'projects', property: 'properties' }
  for (const [type, collection] of Object.entries(collections)) {
    const api = `../packages/extensions/fireux-${collection}/server/api/${type}/[id]`
    const router = createRouter()
    for (const method of ['get', 'post', 'delete']) {
      router[method]('/:id/logo', (await import(`${api}/logo.${method}.ts`)).default)
    }
    if (type !== 'business') router.delete('/:id', (await import(api + '.delete.ts')).default)
    const handle = toPlainHandler(createApp().use(router))
    const request = (method = 'GET', revision = 'none', body = png, mime = 'image/png') => handle({
      method, path: '/record/logo?revision=' + revision,
      headers: { authorization: 'Bearer ' + idToken, 'content-type': mime, 'content-length': String(body.length) },
      body: method === 'POST' ? body : undefined,
    })
    const deleteRecord = () => handle({ method: 'DELETE', path: '/record', headers: { authorization: 'Bearer ' + idToken } })
    const doc = db.doc(collection + '/record')
    const identity = type === 'kitchen' ? { currency: 'CHF', visible: false } : {}
    await doc.create({ name: 'Test', description: '', identity })
    const refs = [{ type, id: doc.id }]
    await member.set({ myWorkspaces: [{ type: type === 'project' ? 'kitchen' : 'project', id: doc.id }] })
    for (const method of ['GET', 'POST', 'DELETE']) assert.equal((await request(method)).status, 404)
    await member.update({ myWorkspaces: refs })
    assert.equal((await handle({ method: 'GET', path: '/record/logo' })).status, 401)
    config.firebase.storageBucket = 'wrong'
    assert.equal((await request()).status, 503)
    delete config.firebase.storageBucket
    const { STORAGE_EMULATOR_HOST, FIREBASE_STORAGE_EMULATOR_HOST } = process.env
    try {
      process.env.FIREBASE_STORAGE_EMULATOR_HOST = 'invalid.example:28193'
      assert.equal((await request()).status, 503)
      process.env.FIREBASE_STORAGE_EMULATOR_HOST = FIREBASE_STORAGE_EMULATOR_HOST
      process.env.STORAGE_EMULATOR_HOST = 'https://invalid.example'
      assert.equal((await request()).status, 503)
    } finally {
      Object.assign(process.env, { STORAGE_EMULATOR_HOST, FIREBASE_STORAGE_EMULATOR_HOST })
    }
    assert.equal((await request('POST', 'none', png, 'image/svg+xml')).status, 415)
    assert.equal((await request('POST', 'none', Buffer.alloc(1048577))).status, 413)
    assert.equal((await request('POST', 'none', Buffer.alloc(80))).status, 400)
    const oversized = Buffer.from(png)
    oversized.writeUInt32BE(1025, 16)
    assert.equal((await request('POST', 'none', oversized)).status, 400)
    assert.deepEqual(await objects(), [])

    // Revoke after upload but before attachment. No transaction may commit the new locator.
    const run = db.runTransaction.bind(db)
    let attempts = 0
    db.runTransaction = async fn => {
      if (++attempts === 2) {
        assert.equal((await objects()).length, 1)
        await member.update({ myWorkspaces: [] })
      }
      return run(fn)
    }
    try {
      assert.equal((await request('POST')).status, 404)
      assert.equal(attempts, 2)
    } finally {
      db.runTransaction = run
    }
    assert.deepEqual(await objects(), [])
    assert.deepEqual((await doc.get()).get('identity'), identity)
    await member.update({ myWorkspaces: refs })

    const created = await request('POST')
    assert.equal(created.status, 200)
    const { revision } = JSON.parse(created.body)
    const key = (await doc.get()).get('identity.logo')
    assert.equal(key, db.databaseId + '/' + doc.path + '/identity/' + revision)
    const stored = (await bucket.file(key).download())[0]
    const saved = JSON.parse((await request()).body)
    assert.deepEqual(saved, { revision, image: 'data:image/png;base64,' + stored.toString('base64') })
    if (type !== 'business') assert.equal((await deleteRecord()).status, 409)

    // Force both writers to complete their initial reads before either can attach.
    const bothRead = Promise.withResolvers()
    let reads = 0
    db.runTransaction = async fn => {
      const result = await run(fn)
      if (++reads === 2) bothRead.resolve()
      await bothRead.promise
      return result
    }
    let winner
    try {
      const writes = await Promise.all([request('POST', revision), request('POST', revision)])
      assert.deepEqual(writes.map(r => r.status).sort(), [200, 409])
      winner = JSON.parse(writes.find(r => r.status === 200).body)
      assert.notEqual(winner.revision, revision)
    } finally {
      db.runTransaction = run
    }
    assert.deepEqual(await objects(), [(await doc.get()).get('identity.logo')])
    assert.equal((await request('DELETE', revision)).status, 409)
    assert.equal((await request('DELETE', winner.revision)).status, 200)
    assert.deepEqual(await objects(), [])
    assert.deepEqual((await doc.get()).get('identity'), identity)
    assert.deepEqual((await member.get()).get('myWorkspaces'), refs)
    if (type === 'business' || type === 'kitchen') {
      await doc.update({ logo_image: 'https://example.invalid/legacy.png' })
      assert.equal((await request()).status, 409)
      assert.equal((await request('POST')).status, 409)
      assert.deepEqual(await objects(), [])
      continue
    }
    if (type === 'client' || type === 'property') {
      const original = (await doc.get()).data()
      for (const extra of [{ identity: null }, { identity: [] }, { identity: { other: true } }, { other: true }]) {
        await doc.set({ ...original, ...extra })
        assert.equal((await deleteRecord()).status, 409)
        assert.deepEqual((await doc.get()).data(), { ...original, ...extra })
        assert.deepEqual((await member.get()).get('myWorkspaces'), refs)
      }
      await doc.set(original)
    }
    assert.equal((await deleteRecord()).status, 204)
    assert.equal((await doc.get()).exists, false)
    assert.deepEqual((await member.get()).get('myWorkspaces'), [])
  }
})
