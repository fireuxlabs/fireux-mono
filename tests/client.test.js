// tests/client.test.js
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { test } from 'node:test'
import { loadNuxtConfig } from '@nuxt/kit'
import { createApp, createError, createRouter, toPlainHandler } from 'h3'

test('FairTrace Client admission, private Detail and edits', async t => {
  // Resolve Nuxt's local TypeScript imports and keep Core's Admin SDK out of this test.
  const hooks = registerHooks({
    resolve(specifier, context, next) {
      if (specifier === '../../../server/utils/firebase') {
        return { shortCircuit: true, url: 'data:text/javascript,export const useFirestoreServer = event => event.context.db' }
      }
      if (context.parentURL?.endsWith('.ts') && specifier.startsWith('.') && !specifier.endsWith('.ts')) {
        return next(specifier + '.ts', context)
      }
      return next(specifier, context)
    },
  })
  t.after(() => hooks.deregister())

  const { requireEntityAccess, requireEntityDocument } = await import('../packages/core/fireux-core/server/utils/entity-access.ts')
  const { readEntityFields } = await import('../packages/core/fireux-core/shared/utils/entity-fields.ts')
  const { default: admission } = await import('../packages/extensions/fireux-workspace/server/middleware/entity-access.ts')
  const globals = {
    requireEntityAccess, requireEntityDocument, readEntityFields,
    defineNuxtConfig: config => config,
    defineAppConfig: config => config,
    useRuntimeConfig: event => event.context.config,
    useFirestoreServer: event => event.context.db,
    requireFirebaseUser(event) {
      if (!event.context.uid) throw createError({ statusCode: 401 })
      return { uid: event.context.uid }
    },
    isFirestoreDocumentId: id => typeof id === 'string' && /^[a-z0-9-]+$/.test(id),
  }
  for (const [key, value] of Object.entries(globals)) {
    assert.equal(Object.hasOwn(globalThis, key), false)
    globalThis[key] = value
    t.after(() => { delete globalThis[key] })
  }

  const nuxt = await loadNuxtConfig({ cwd: import.meta.dirname + '/../projects/fairtrace/fairtrace-app', dotenv: false })
  const { default: app } = await import('../projects/fairtrace/fairtrace-app/app/app.config.ts')
  const config = nuxt.runtimeConfig
  assert.ok(nuxt._layers.some(layer => layer.cwd.endsWith('/fireux-clients')))
  assert.equal(app.app.workspace, 'client')
  assert.equal(config.public.fireux.appId, 'fairtrace-app')
  assert.equal(config.fireux.ecosystemId, 'fairtrace')
  assert.equal(config.firebase.projectId, 'fairtrace-ecosystem')
  assert.equal(config.firebase.databaseId, 'fairtrace')

  const documents = new Map([
    ['apps/fairtrace-app', { status: 'active', role: 'global', ecosystem_id: 'fairtrace' }],
  ])
  let nextId = 0
  function collection(path) {
    return {
      firestore: db,
      doc(id = 'fictional-' + ++nextId) {
        const key = path + '/' + id
        return {
          id, key, firestore: db,
          collection: name => collection(key + '/' + name),
          get() {
            const data = documents.get(key)
            return { id, ref: this, exists: !!data, data: () => data, get: field => data?.[field] }
          },
        }
      },
    }
  }
  const db = {
    collection,
    getAll: (...refs) => Promise.all(refs.map(ref => ref.get())),
    runTransaction: operation => operation({
      get: ref => ref.get(),
      create(ref, data) {
        assert.equal(documents.has(ref.key), false)
        documents.set(ref.key, data)
      },
      update(ref, data) {
        assert.ok(documents.has(ref.key))
        documents.set(ref.key, { ...documents.get(ref.key), ...data })
      },
    }),
  }

  const router = createRouter()
  router.get('/api/workspace', (await import('../packages/extensions/fireux-workspace/server/api/workspace/index.get.ts')).default)
  router.get('/api/client', (await import('../packages/extensions/fireux-clients/server/api/client/index.get.ts')).default)
  router.delete('/api/client/:id', (await import('../packages/extensions/fireux-clients/server/api/client/[id].delete.ts')).default)
  router.post('/api/client', (await import('../packages/extensions/fireux-clients/server/api/client/index.post.ts')).default)
  router.get('/api/client/:id', (await import('../packages/extensions/fireux-clients/server/api/client/[id].get.ts')).default)
  router.patch('/api/client/:id', (await import('../packages/extensions/fireux-clients/server/api/client/[id].patch.ts')).default)
  const handle = toPlainHandler(createApp().use(admission).use(router))
  async function api(uid, method, path, status, body) {
    const response = await handle({
      path: '/api/' + path, method, context: { uid, db, config },
      headers: { 'content-type': 'application/json' }, body: JSON.stringify(body),
    })
    assert.equal(response.status, status, method + ' ' + path)
    if (status === 200 || status === 201) return JSON.parse(response.body)
  }

  const uid = 'operator'
  const empty = { appId: 'fairtrace-app', uid, participating: false, canCreate: true, myWorkspaces: [] }
  await api(null, 'GET', 'client/unassigned', 401)
  await api(null, 'POST', 'client', 401)
  assert.deepEqual(await api(uid, 'GET', 'workspace', 200), empty)
  await api(uid, 'GET', 'client/unassigned', 404)
  await api(uid, 'POST', 'client', 400, { name: 'Unexpected' })
  assert.equal(documents.size, 1)

  assert.deepEqual(await api(uid, 'GET', 'client', 200), [])
  const initial = { name: 'My Client', description: '' }
  const created = await api(uid, 'POST', 'client', 201)
  const { id } = created
  assert.deepEqual(created, { id, ...initial })
  assert.deepEqual(documents.get('clients/' + id), initial)
  assert.deepEqual(documents.get('apps/fairtrace-app/users/' + uid), { myWorkspaces: [{ type: 'client', id }] })
  const path = 'client/' + id
  assert.deepEqual(await api(uid, 'GET', 'client', 200), [created])
  assert.deepEqual(await api('other', 'GET', 'client', 200), [])
  await api(uid, 'DELETE', path, 403)
  assert.deepEqual(documents.get('clients/' + id), initial)
  await api(uid, 'POST', 'client', 204)
  assert.equal(documents.size, 3)
  assert.deepEqual(await api(uid, 'GET', 'workspace', 200), {
    ...empty, participating: true, myWorkspaces: [{ type: 'client', id }],
  })
  assert.deepEqual(await api(uid, 'GET', path, 200), created)
  await api('other', 'GET', path, 404)
  await api('other', 'PATCH', path, 404, { name: 'Denied' })
  documents.set('apps/fairtrace-app/users/other', { myWorkspaces: [{ type: 'agency', id }] })
  await api('other', 'GET', path, 404)
  await api('other', 'PATCH', path, 404, { name: 'Denied' })
  await api('other', 'POST', 'client', 204)
  for (const changes of [{}, { id }, { name: ' ' }, { name: 'x'.repeat(81) }, { description: 'x'.repeat(501) }]) {
    await api(uid, 'PATCH', path, 400, changes)
  }
  assert.deepEqual(documents.get('clients/' + id), initial)
  assert.deepEqual(await api(uid, 'PATCH', path, 200, { name: '  Example Water  ' }), { ...created, name: 'Example Water' })
  assert.deepEqual(await api(uid, 'PATCH', path, 200, { description: '  Fictional  ' }), { id, name: 'Example Water', description: 'Fictional' })
  assert.deepEqual(await api(uid, 'GET', path, 200), { id, name: 'Example Water', description: 'Fictional' })
})
