// tests/client.test.js
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { test } from 'node:test'
import { loadNuxtConfig } from '@nuxt/kit'
import { createApp, createError, createRouter, toPlainHandler } from 'h3'

test('FairTrace Workspace participation, scoped Client reads and authenticated Identity', async t => {
  // Resolve Nuxt's TypeScript imports and use the fixture database for App admission.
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

  const { requireFirebaseEmulators } = await import('../packages/core/fireux-core/server/utils/firebase.ts')
  const { createEntityReader, useFirestoreRead } = await import('../packages/core/fireux-core/server/utils/firebase-read.ts')
  const globals = {
    defineNuxtConfig: config => config,
    defineAppConfig: config => config,
    useRuntimeConfig: event => event.context.config,
    createEntityReader,
    useFirestoreRead,
    useFirestoreServer: event => event.context.db,
    requireFirebaseEmulators,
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
    runTransaction: callback => callback({ get: ref => ref.get() }),
  }

  const router = createRouter()
  router.get('/api/workspace', (await import('../packages/extensions/fireux-workspace/server/api/workspace/index.get.ts')).default)
  router.get('/api/client', (await import('../packages/extensions/fireux-clients/server/api/client/index.get.ts')).default)
  router.delete('/api/client/:id', (await import('../packages/extensions/fireux-clients/server/api/client/[id].delete.ts')).default)
  router.post('/api/client', (await import('../packages/extensions/fireux-clients/server/api/client/index.post.ts')).default)
  router.get('/api/client/:id', (await import('../packages/extensions/fireux-clients/server/api/client/[id].get.ts')).default)
  router.patch('/api/client/:id', (await import('../packages/extensions/fireux-clients/server/api/client/[id].patch.ts')).default)
  const handle = toPlainHandler(createApp().use(router))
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
  await api(null, 'GET', 'workspace', 401)
  assert.deepEqual(await api(uid, 'GET', 'workspace', 200), empty)
  const id = 'shared-id'
  const refs = [{ type: 'client', id }, { type: 'project', id }]
  documents.set('apps/fairtrace-app/users/' + uid, { myWorkspaces: refs })
  assert.deepEqual((await api(uid, 'GET', 'workspace', 200)).myWorkspaces, refs)

  for (const actor of [null, uid]) {
    await api(actor, 'GET', 'client', 404)
    await api(actor, 'POST', 'client', actor ? 204 : 401, { name: 'Example' })
    await api(actor, 'GET', 'client/' + id, 404)
    await api(actor, 'PATCH', 'client/other', actor ? 404 : 401, { name: 'Example' })
    await api(actor, 'DELETE', 'client/' + id, 503)
  }
  assert.equal(documents.size, 2)
  documents.get('apps/fairtrace-app').status = 'inactive'
  await api(uid, 'GET', 'workspace', 404)
})
