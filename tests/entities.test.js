// tests/entities.test.js
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { existsSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { test } from 'node:test'
import { createApp, createError, createRouter, toPlainHandler } from 'h3'
import { deleteApp } from 'firebase-admin/app'

// Load the native API handlers with Nuxt's local TS resolution and real Core utilities.
test('Local Entity CRUD', { timeout: 60000 }, async t => {
  const projectId = 'demo-fireux-entities'
  assert.equal(process.env.GCLOUD_PROJECT, projectId)
  assert.equal(process.env.FIRESTORE_EMULATOR_HOST, '127.0.0.1:28192')
  assert.equal(process.env.FIREBASE_AUTH_EMULATOR_HOST, '127.0.0.1:28191')
  const firebase = { projectId, databaseId: 'entity-' + randomUUID().slice(0, 12) }
  const hooks = registerHooks({
    resolve(name, ctx, next) {
      if (ctx.parentURL?.endsWith('.ts') && name.startsWith('.') && !name.endsWith('.ts')) {
        return next(name + (existsSync(new URL(name + '.ts', ctx.parentURL)) ? '.ts' : '/index.ts'), ctx)
      }
      return next(name, ctx)
    },
  })
  t.after(() => hooks.deregister())
  const { isFirestoreDocumentId } = await import('../packages/core/fireux-core/server/utils/firestore-document-id.ts')
  const { getFirebaseAdminApp, requireFirebaseUser, useFirestoreServer } = await import('../packages/core/fireux-core/server/utils/firebase.ts')
  const { requireActiveApp } = await import('../packages/core/fireux-core/entities/App/server/read.ts')
  const { readEntityFields } = await import('../packages/core/fireux-core/shared/utils/entity-fields.ts')

  const { requireEntityAccess, requireEntityDocument } = await import('../packages/core/fireux-core/server/utils/entity-access.ts')
  const globals = {
    isFirestoreDocumentId, readEntityFields, requireFirebaseUser, useFirestoreServer,
    requireEntityAccess, requireEntityDocument,
    useRuntimeConfig: event => event.context.config,
  }
  for (const [name, value] of Object.entries(globals)) {
    assert.equal(Object.hasOwn(globalThis, name), false)
    globalThis[name] = value
    t.after(() => { delete globalThis[name] })
  }

  const setup = { context: { config: { firebase } } }
  const db = useFirestoreServer(setup)
  const admin = getFirebaseAdminApp(setup)
  t.after(async () => {
    await db.terminate()
    await deleteApp(admin)
  })
  async function guest() {
    const response = await fetch('http://127.0.0.1:28191/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo', {
      method: 'POST', redirect: 'error', headers: { 'Content-Type': 'application/json' }, body: '{"returnSecureToken":true}',
    })
    assert.equal(response.status, 200)
    return response.json()
  }
  const { idToken: token, localId: uid } = await guest()
  const { idToken: other } = await guest()
  const run = randomUUID()
  let kitchenId
  for (const type of ['project', 'product', 'kitchen', 'item', 'menu', 'recipe', 'client', 'portfolio', 'property']) {
    await t.test(type, async () => {
      const nested = type === 'item' || type === 'menu'
      const binding = nested ? 'kitchen' : type
      const name = type === 'property' ? 'properties' : type + 's'
      const appId = binding + '-' + run
      const config = {
        firebase, public: { fireux: { appId } },
        fireux: { ecosystemId: 'demo' },
      }
      if (!nested) await db.doc('apps/' + appId).create({ role: 'global', status: 'active', ecosystem_id: 'demo' })
      const path = nested ? 'kitchen/[id]/' + name : type
      const base = '/api/' + path.replace('[id]', kitchenId)
      const app = db.doc('apps/' + appId)
      const kitchen = nested && db.collection('kitchens').doc(kitchenId)
      const collection = kitchen ? kitchen.collection(name) : db.collection(name)
      async function stored(id) {
        if (type !== 'menu') return collection.doc(id).get()
        const { kitchenMenus } = await import('../packages/extensions/fireux-kitchens/entities/Menu/server/read.ts')
        const snapshot = await kitchenMenus(kitchen).get()
        return snapshot.docs.find(doc => doc.id === id)
      }
      const pkg = nested || type === 'recipe' ? 'kitchens' : name
      const router = createRouter()
      for (const [op, method] of [['index', 'get'], ['index', 'post'], ['id', 'get'], ['id', 'patch'], ['id', 'delete']]) {
        const route = op === 'index' ? '' : '/[' + (nested ? type + 'Id' : 'id') + ']'
        const mod = await import('../packages/extensions/fireux-' + pkg + '/server/api/' + path + (route || '/index') + '.' + method + '.ts')
        router[method]('/api/' + (path + route).replaceAll(/\[(\w+)\]/g, ':$1'), mod.default)
      }
      const handle = toPlainHandler(createApp().use(router))
      // Only this test host admits the synthetic operator in the fresh database.
      // Tokens, App scope, routes and persistence use the normal server functions.
      async function request(url, method, body, auth = token, settings = config) {
        const context = { config: settings }
        context.authorizeEntity = (actor, resource, action) => {
          if (settings.firebase !== firebase) throw createError({ statusCode: 403 })
          if (actor !== uid || resource !== binding || settings.public.fireux.appId !== appId) {
            throw createError({ statusCode: 404 })
          }
          if (action === 'create') {
            return async (transaction, input) => {
              await requireActiveApp({ context }, transaction)
              return { input }
            }
          }
          return async transaction => {
            await requireActiveApp({ context }, transaction)
            const docs = await db.collection(nested ? 'kitchens' : name).listDocuments()
            return docs.map(doc => doc.id)
          }
        }
        return handle({
          path: url, method, context,
          headers: { 'content-type': 'application/json', ...(auth && { authorization: 'Bearer ' + auth }) }, body,
        })
      }
      async function api(path, method, status, body, auth) {
        const res = await request(base + path, method, JSON.stringify(body), auth)
        assert.equal(res.status, status, method + ' ' + type + ' expected ' + status + ' got ' + res.status)
        if (status === 200 || status === 201) return JSON.parse(res.body)
      }
      const input = { name: 'One', description: 'Example' }
      if (type === 'product') input.kind = 'product'
      if (type === 'item') input.category = 'food'
      const changes = { name: 'Updated' }
      if (type === 'recipe') {
        await api('', 'POST', 400, { method: ['Mix'] })
        input.inputs = [
          { kind: 'ingredient', reference_id: 'flour', quantity: 100, unit: 'g' },
          { kind: 'preparation', reference_id: 'starter', quantity: 25, unit: 'g' },
        ]
        input.method = ['Mix', 'Rest']
        input.yield = { quantity: 1, unit: 'loaf' }
        input.source = { title: 'Test', url: 'https://example.test/recipe' }
        input.output_preparation_id = 'bread'
        changes.yield = null
        changes.source = null
        changes.output_preparation_id = null
      }
      const denied = await handle({
        path: base, method: 'POST', context: { config },
        headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' }, body: JSON.stringify(input),
      })
      assert.equal(denied.status, 403)
      const unsafe = { ...config, firebase: { ...firebase, databaseId: 'other' } }
      assert.equal((await request(base + '/forbidden', 'DELETE', undefined, token, unsafe)).status, 403)
      await api('', 'POST', 401, input, '')
      if (type === 'product') {
        await api('', 'POST', 400, { ...input, source_app_id: 'another-app' })
        assert.equal((await request(base, 'POST', JSON.stringify(input), token, unsafe)).status, 403)
      }
      const first = await api('', 'POST', 201, input)
      const second = await api('', 'POST', 201, { ...input, name: 'Two' })
      assert.ok(first.id && second.id && first.id !== second.id)
      if (type === 'kitchen') kitchenId = first.id
      if (type === 'product') {
        await api('/' + first.id, 'PATCH', 404, changes, other)
        await api('/' + first.id, 'PATCH', 400, { status: 'draft' })
        assert.equal((await request(base + '/' + first.id, 'PATCH', JSON.stringify(changes), token, unsafe)).status, 403)
        const product = (await stored(first.id)).data()
        assert.deepEqual(product, { ...input, status: 'published', source_app_id: appId })
      } else {
        await api('/' + first.id, 'GET', 404, undefined, other)
      }
      const list = async () => (await api('', 'GET', 200)).map(row => row.id).sort()
      assert.deepEqual(await list(), [first.id, second.id].sort())
      for (const doc of [first, second]) {
        assert.equal((await api('/' + doc.id, 'GET', 200)).name, doc.name)
        assert.equal((await stored(doc.id)).get('name'), doc.name)
      }
      if (type === 'recipe') {
        const ref = collection.doc(first.id)
        assert.deepEqual((await stored(first.id)).data(), input)
        const renamed = await api('/' + first.id, 'PATCH', 200, { name: ' Renamed ' })
        assert.deepEqual(renamed, { ...first, name: 'Renamed' })
        assert.equal((await ref.get()).get('name'), 'Renamed')
        await ref.update({ private_note: 'Keep' })
        const before = await ref.get()
        for (const invalid of [
          { kitchen_id: 'forbidden' }, { created: {} }, { name: ' ' }, { method: [''] },
          { inputs: [{ ...input.inputs[0], reference_id: 'bad/id' }] },
          { inputs: [{ ...input.inputs[0], kind: 'product' }] },
          { yield: { quantity: 0, unit: 'g' } },
          { source: { title: 'Test', url: 'https://person@example.test' } },
          { source: { title: 'Test', url: 'https://example.test/' + 'é'.repeat(350) } },
        ]) await api('/' + first.id, 'PATCH', 400, invalid)
        await api('/' + first.id, 'PATCH', 404, changes, other)
        assert.ok((await ref.get()).updateTime.isEqual(before.updateTime))
      }
      if (type === 'menu') {
        const before = await stored(first.id)
        for (const command of [{ action: 'edit', name: 'Hidden' }, { action: 'publish' }, { published: true }, { items: [] }]) {
          await api('/' + first.id, 'PATCH', 400, command)
        }
        assert.ok((await stored(first.id)).updateTime.isEqual(before.updateTime))
      }
      const saved = await api('/' + first.id, 'PATCH', 200, changes)
      if (type === 'recipe') {
        const expected = { name: 'Updated', description: input.description, inputs: input.inputs, method: input.method }
        assert.deepEqual(saved, { id: first.id, ...expected })
        assert.deepEqual((await stored(first.id)).data(), { ...expected, private_note: 'Keep' })
        assert.deepEqual(await api('/' + first.id, 'GET', 200), saved)
        assert.equal((await api('', 'GET', 200)).some(row => 'private_note' in row), false)
      }
      assert.equal(saved.id, first.id)
      assert.equal(saved.name, 'Updated')
      assert.equal((await api('/' + first.id, 'GET', 200)).name, saved.name)
      assert.equal((await stored(first.id)).get('name'), saved.name)
      await api('/' + second.id, 'DELETE', 404, undefined, other)
      assert.ok((await stored(second.id)).exists)
      await api('/' + second.id, 'DELETE', 204)
      await api('/' + second.id, 'GET', 404)
      assert.ok(!(await stored(second.id))?.exists)
      assert.deepEqual(await list(), [first.id])
      assert.equal((await app.collection('users').get()).empty, true)
      assert.equal((await stored(first.id)).get('name'), saved.name)
    })
  }
})
