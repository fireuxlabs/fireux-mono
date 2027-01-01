// tests/project-mutations.test.js
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { registerHooks } from 'node:module'
import { test } from 'node:test'
import { deleteApp } from 'firebase-admin/app'
import { GrpcStatus } from 'firebase-admin/firestore'
import { createApp, createError, createRouter, toPlainHandler } from 'h3'

const projectId = 'demo-fireux-entities'
test('Principal Entity mutations check participation inside the transaction', {
  skip: process.env.GCLOUD_PROJECT !== projectId && 'Requires the isolated Entity emulators',
}, async t => {
  assert.equal(process.env.FIRESTORE_EMULATOR_HOST, '127.0.0.1:28192')
  assert.equal(process.env.FIREBASE_AUTH_EMULATOR_HOST, '127.0.0.1:28191')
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
  const { createEntityReader } = await import(core + 'server/utils/firebase-read.ts')
  const { isFirestoreDocumentId } = await import(core + 'shared/utils/firestore-document-id.ts')
  const { readEntityFields } = await import(core + 'shared/utils/entity-fields.ts')
  const config = {
    firebase: { projectId, databaseId: 'update-' + randomUUID().slice(0, 12) },
    public: { fireux: { appId: 'test-app' } }, fireux: { ecosystemId: 'test' },
  }
  const globals = {
    createError, createEntityReader, isFirestoreDocumentId, readEntityFields, requireFirebaseEmulators, requireFirebaseUser, useFirestoreServer,
    useRuntimeConfig: () => config,
  }
  for (const [key, value] of Object.entries(globals)) {
    assert.equal(Object.hasOwn(globalThis, key), false)
    globalThis[key] = value
    t.after(() => { delete globalThis[key] })
  }
  const db = useFirestoreServer({})
  const admin = getFirebaseAdminApp({})
  t.after(async () => { await db.terminate(); await deleteApp(admin) })
  const base = '../packages/extensions/fireux-projects/'
  const { default: patchProject } = await import(base + 'server/api/project/[id].patch.ts')
  const handle = toPlainHandler(createApp().use(createRouter().patch('/api/project/:id', patchProject)))
  async function checkClosed(post, patch, remove, path) {
    const saved = config.firebase
    config.firebase = { ...saved, projectId: 'demo-mismatched' }
    try {
      assert.equal((await post({ method: 'POST', path })).status, 401)
      if (path === '/api/project') {
        assert.equal((await post({ method: 'POST', path: path + '?intent=additional' })).status, 503)
      }
      assert.equal((await patch({ method: 'PATCH', path: path + '/example' })).status, 401)
      assert.equal((await remove({ method: 'DELETE', path: path + '/example' })).status, 503)
    } finally {
      config.firebase = saved
    }
  }
  async function guest() {
    const response = await fetch('http://127.0.0.1:28191/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo', {
      method: 'POST', redirect: 'error', headers: { 'content-type': 'application/json' }, body: '{"returnSecureToken":true}',
    })
    assert.equal(response.status, 200)
    return response.json()
  }
  const { localId, idToken } = await guest()
  const app = db.doc('apps/test-app')
  const member = app.collection('users').doc(localId)
  const project = db.doc('projects/my project')
  const reference = { type: 'project', id: project.id }
  const request = (token = idToken, changes = { name: 'Edited' }) => ({
    method: 'PATCH', path: '/api/project/my%20project', body: JSON.stringify(changes),
    headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' },
  })
  await project.create({ name: 'Before', description: 'Keep', extra: true })
  assert.equal((await handle(request(''))).status, 401)
  assert.equal((await handle(request())).status, 404)
  await app.create({ ecosystem_id: 'test', status: 'active', role: 'global' })
  assert.equal((await handle(request())).status, 404)
  for (const refs of [[], [{ type: 'kitchen', id: project.id }], [{ type: 'project', id: 'other' }]]) {
    await member.set({ myWorkspaces: refs })
    assert.equal((await handle(request())).status, 404)
  }
  await member.set({ myWorkspaces: [reference] })
  assert.equal((await handle(request((await guest()).idToken))).status, 404)
  assert.equal((await handle(request(idToken, { owner_id: localId }))).status, 400)
  assert.equal((await project.get()).get('name'), 'Before')
  const invalid = { ...request(), path: '/api/project/invalid%2Fid' }
  assert.equal((await handle(invalid)).status, 404)
  const response = await handle(request(idToken, { name: ' Changed ' }))
  assert.equal(response.status, 200)
  assert.deepEqual(JSON.parse(response.body), { id: project.id, name: 'Changed', description: 'Keep' })

  // Force a transaction retry after staging the write, then revoke before the next attempt.
  const run = db.runTransaction.bind(db)
  let attempts = 0
  db.runTransaction = fn => run(async transaction => {
    if (++attempts === 2) await member.update({ myWorkspaces: [] })
    const result = await fn(transaction)
    if (attempts === 1) throw Object.assign(new Error('Retry'), { code: GrpcStatus.ABORTED })
    return result
  })
  assert.equal((await handle(request())).status, 404)
  assert.equal(attempts, 2)
  db.runTransaction = run
  await member.update({ myWorkspaces: [reference] })
  await app.update({ status: 'inactive' })
  assert.equal((await handle(request())).status, 404)
  assert.deepEqual((await project.get()).data(), { name: 'Changed', description: 'Keep', extra: true })

  const { default: postProject } = await import(base + 'server/api/project/index.post.ts')
  const create = toPlainHandler(createApp().use(createRouter().post('/api/project', postProject)))
  const { default: deleteProject } = await import(base + 'server/api/project/[id].delete.ts')
  const remove = toPlainHandler(createApp().use(createRouter().delete('/api/project/:id', deleteProject)))
  await checkClosed(create, handle, remove, '/api/project')
  const caller = await guest()
  const participant = app.collection('users').doc(caller.localId)
  const initial = {
    ...request(caller.idToken, { name: ' First ' }), method: 'POST', path: '/api/project',
  }
  const additional = { ...initial, path: '/api/project?intent=additional' }
  assert.equal((await create({ ...initial, headers: {} })).status, 401)
  assert.equal((await create(initial)).status, 404)
  await app.update({ status: 'active', role: 'tenant' })
  assert.equal((await create(initial)).status, 403)
  await app.update({ role: 'global' })
  assert.equal((await create(additional)).status, 403)
  assert.equal((await create({ ...initial, path: '/api/project?intent=unknown' })).status, 400)
  assert.equal((await create({ ...initial, body: '{"name":"First","appId":"other"}' })).status, 400)
  assert.equal((await participant.get()).exists, false)

  const projects = db.collection('projects')
  const results = await Promise.all([create(initial), create(initial)])
  assert.deepEqual(results.map(r => r.status).sort(), [201, 204])
  const first = JSON.parse(results.find(r => r.status === 201).body)
  assert.deepEqual(first, { id: first.id, name: 'First', description: '' })
  assert.deepEqual((await projects.doc(first.id).get()).data(), { name: 'First', description: '' })
  const refs = [{ type: 'project', id: first.id }]
  assert.deepEqual((await participant.get()).data(), { myWorkspaces: refs })
  assert.equal((await projects.get()).size, 2)

  const existing = { profile: 'Keep', myWorkspaces: [{ type: 'kitchen', id: 'unrelated' }] }
  await participant.set(existing)
  const failure = t.mock.method(db, 'runTransaction', fn => run(transaction => {
    transaction.update = ref => {
      assert.equal(ref.path, participant.path)
      throw createError({ statusCode: 409 })
    }
    return fn(transaction)
  }))
  try {
    assert.equal((await create(initial)).status, 409)
  } finally {
    failure.mock.restore()
  }
  assert.equal((await projects.get()).size, 2)
  assert.deepEqual((await participant.get()).data(), existing)
  const withOtherType = await create(initial)
  assert.equal(withOtherType.status, 201)
  const extra = await create(additional)
  assert.equal(extra.status, 201)
  const ids = [withOtherType, extra].map(r => JSON.parse(r.body).id)
  assert.notEqual(ids[0], ids[1])
  assert.deepEqual((await participant.get()).data(), {
    profile: 'Keep',
    myWorkspaces: [...existing.myWorkspaces, ...ids.map(id => ({ type: 'project', id }))],
  })

  await t.test('Delete requires an unshared, empty Project and removes only its exact reference', async () => {
    const target = projects.doc(ids[1])
    const ref = { type: 'project', id: target.id }
    const otherType = { type: 'client', id: target.id }
    const keep = [...existing.myWorkspaces, { type: 'project', id: ids[0] }, otherType]
    const before = { profile: 'Keep', myWorkspaces: [...keep, ref] }
    await participant.set(before)
    const deletion = {
      method: 'DELETE', path: '/api/project/' + target.id, headers: initial.headers,
    }
    assert.equal((await remove({ ...deletion, headers: {} })).status, 401)
    assert.equal((await remove({ ...deletion, headers: request().headers })).status, 404)
    assert.equal((await remove({ ...deletion, path: invalid.path })).status, 404)
    const missing = { type: 'project', id: 'missing' }
    await participant.update({ myWorkspaces: [...before.myWorkspaces, missing] })
    assert.equal((await remove({ ...deletion, path: '/api/project/missing' })).status, 404)
    assert.deepEqual((await participant.get()).get('myWorkspaces'), [...before.myWorkspaces, missing])
    await participant.update({ myWorkspaces: [...before.myWorkspaces, ref] })
    assert.equal((await remove(deletion)).status, 409)
    await participant.set(before)
    const second = db.doc('apps/other-app/users/other-person')
    await second.create({ myWorkspaces: [ref] })
    assert.equal((await remove(deletion)).status, 409)
    assert.deepEqual((await second.get()).data(), { myWorkspaces: [ref] })
    await second.delete()
    const ecosystem = db.doc('ecosystems/linked')
    await ecosystem.create({ project_id: target.id })
    assert.equal((await remove(deletion)).status, 409)
    assert.deepEqual((await ecosystem.get()).data(), { project_id: target.id })
    await ecosystem.delete()
    const child = target.collection('notes').doc('one')
    await child.create({ text: 'Keep' })
    assert.equal((await remove(deletion)).status, 409)
    assert.deepEqual((await child.get()).data(), { text: 'Keep' })
    assert.deepEqual((await participant.get()).data(), before)
    assert.equal((await target.get()).exists, true)
    await child.delete()
    const rollback = t.mock.method(db, 'runTransaction', fn => run(transaction => {
      transaction.update = () => { throw createError({ statusCode: 409 }) }
      return fn(transaction)
    }))
    try {
      assert.equal((await remove(deletion)).status, 409)
    } finally {
      rollback.mock.restore()
    }
    assert.equal((await target.get()).exists, true)
    assert.deepEqual((await participant.get()).data(), before)
    assert.equal((await remove(deletion)).status, 204)
    assert.equal((await target.get()).exists, false)
    assert.deepEqual((await participant.get()).data(), { profile: 'Keep', myWorkspaces: keep })
    assert.equal((await projects.doc(ids[0]).get()).exists, true)
    assert.equal((await remove(deletion)).status, 404)
  })

  let expected = [reference]
  const createdEntities = []
  for (const [entity, collection] of Object.entries({
    Client: 'clients', Kitchen: 'kitchens', Portfolio: 'portfolios', Property: 'properties',
  })) {
    await t.test(entity, async () => {
      const type = entity.toLowerCase()
      const root = `../packages/extensions/fireux-${collection}/server/api/${type}`
      const insert = await import(root + '/index.post.ts')
      const edit = await import(root + '/[id].patch.ts')
      const destroy = await import(root + '/[id].delete.ts')
      const path = '/api/' + type
      const mutate = toPlainHandler(createApp().use(
        createRouter().post(path, insert.default).patch(path + '/:id', edit.default).delete(path + '/:id', destroy.default),
      ))
      await checkClosed(mutate, mutate, mutate, path)
      const start = { ...request(idToken, { name: ' First ' }), path, method: 'POST' }
      assert.equal((await mutate({ ...start, headers: {} })).status, 401)
      assert.equal((await mutate({ ...start, path: path + '?intent=additional' })).status, 400)
      const created = await mutate(start)
      assert.equal(created.status, 201)
      const { id } = JSON.parse(created.body)
      assert.deepEqual(JSON.parse(created.body), { id, name: 'First', description: '' })
      assert.equal((await mutate(start)).status, 204)
      expected.push({ type, id })
      assert.deepEqual((await member.get()).get('myWorkspaces'), expected)
      const change = { ...request(), path: path + '/' + id }
      assert.equal((await mutate({ ...request(caller.idToken), path: change.path })).status, 404)
      const updated = await mutate(change)
      assert.equal(updated.status, 200)
      assert.deepEqual(JSON.parse(updated.body), { id, name: 'Edited', description: '' })
      const records = await db.collection(collection).get()
      assert.equal(records.size, 1)
      assert.equal(records.docs[0].id, id)
      assert.deepEqual(records.docs[0].data(), { name: 'Edited', description: '' })
      createdEntities.push({ type, id, mutate, target: records.docs[0].ref })
    })
  }
  for (const { type, id, mutate, target } of createdEntities) {
    await t.test('Delete ' + type, async () => {
      const deletion = { method: 'DELETE', path: '/api/' + type + '/' + id, headers: request().headers }
      const ref = { type, id }
      assert.equal((await mutate({ ...deletion, headers: {} })).status, 401)
      assert.equal((await mutate({ ...deletion, headers: initial.headers })).status, 404)
      const shared = db.doc('apps/other-app/users/other-person')
      await shared.create({ myWorkspaces: [ref] })
      assert.equal((await mutate(deletion)).status, 409)
      assert.deepEqual((await shared.get()).data(), { myWorkspaces: [ref] })
      await shared.delete()
      const dependencies = {
        client: [
          ['portfolios/example/tasks/example', { linked_entity_type: type, linked_entity_id: id }],
        ],
        kitchen: [
          ['drivers/example', { kitchen_links: [{ kitchen_id: id, active: false }] }],
          ['users/example/app-state/example', { active_kitchen_ids: [id] }],
          [target.path + '/items/example', { name: 'Item' }],
        ],
        portfolio: [
          ['properties/example', { portfolio_id: id }],
          ['clients/example', { portfolio_id: id }],
          [target.path + '/tasks/example', { name: 'Task' }],
        ],
        property: [
          ['portfolios/example/compliance-records/example', { property_id: id }],
          ['portfolios/example/document-links/example', { target_type: type, target_id: id }],
          ['portfolios/example/tasks/example', { linked_entity_type: type, linked_entity_id: id }],
          [target.path + '/reservations/example', { name: 'Reservation' }],
        ],
      }
      for (const [path, fields] of [...dependencies[type], [target.path + '/notes/example', { value: 'Keep' }]]) {
        const dependent = db.doc(path)
        await dependent.create(fields)
        assert.equal((await mutate(deletion)).status, 409, path)
        assert.deepEqual((await dependent.get()).data(), fields)
        await dependent.delete()
      }
      assert.deepEqual((await member.get()).get('myWorkspaces'), expected)
      assert.equal((await target.get()).exists, true)
      assert.equal((await mutate(deletion)).status, 204)
      expected = expected.filter(entry => entry.type !== type || entry.id !== id)
      assert.equal((await target.get()).exists, false)
      assert.deepEqual((await member.get()).get('myWorkspaces'), expected)
    })
  }
  assert.deepEqual(expected, [reference])
})
