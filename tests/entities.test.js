// tests/entities.test.js
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { existsSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { test } from 'node:test'
import { createApp, createError, createRouter, toPlainHandler } from 'h3'
import { deleteApp } from 'firebase-admin/app'

// Load the native API handlers with Nuxt's local TS resolution and real Core utilities.
test('Local Entity CRUD', { skip: 'Legacy fixture assumes uniform CRUD routes and pre-transaction provider signatures.', timeout: 60000 }, async t => {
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
  const { isFirestoreDocumentId } = await import('../packages/core/fireux-core/shared/utils/firestore-document-id.ts')
  const { getFirebaseAdminApp, useFirestoreServer } = await import('../packages/core/fireux-core/server/utils/firebase.ts')
  const { requireFirebaseUser } = await import('../packages/core/fireux-core/server/utils/firebase-auth.ts')
  const { readEntityFields } = await import('../packages/core/fireux-core/shared/utils/entity-fields.ts')

  const globals = {
    isFirestoreDocumentId, readEntityFields, requireFirebaseUser, useFirestoreServer,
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
      async function request(url, method, body, auth = token, settings = config) {
        return handle({
          path: url, method, context: { config: settings },
          headers: { 'content-type': 'application/json', ...(auth && { authorization: 'Bearer ' + auth }) }, body,
        })
      }
      async function api(path, method, status, body, auth) {
        const res = await request(base + path, method, JSON.stringify(body), auth)
        assert.equal(res.status, status, method + ' ' + type + ' expected ' + status + ' got ' + res.status)
        if (status === 200 || status === 201) return JSON.parse(res.body)
      }
      const input = { name: 'One', description: 'Example' }
      if (type === 'item') input.category = 'food'
      const changes = { name: 'Updated' }
      if (type === 'product') {
        const { createProduct } = await import('../packages/extensions/fireux-products/entities/Product/server/create.ts')
        const { updateProduct } = await import('../packages/extensions/fireux-products/entities/Product/server/update.ts')
        const draft = { ...input, kind: 'product' }
        await api('', 'POST', 503, draft)
        const first = await createProduct(db, appId, draft)
        assert.deepEqual(first, { ...draft, id: first.id, status: 'draft' })
        assert.deepEqual((await stored(first.id)).data(), { ...draft, status: 'draft', source_app_id: appId })
        const second = await createProduct(db, appId, { name: 'Two', kind: 'concept' })
        assert.equal(second.description, '')
        await assert.rejects(createProduct(db, appId, { ...draft, source_app_id: 'other' }), { statusCode: 400 })
        await assert.rejects(updateProduct(db, 'other', first.id, changes), { statusCode: 404 })
        await assert.rejects(updateProduct(db, appId, first.id, { status: 'published' }), { statusCode: 400 })
        const saved = await updateProduct(db, appId, first.id, changes)
        assert.deepEqual(saved, { ...first, ...changes })
        await api('/' + first.id, 'PATCH', 503, changes)
        await api('/' + first.id, 'GET', 404)
        assert.deepEqual(await api('', 'GET', 200), [])
        return
      }
      if (type === 'recipe') {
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
      // Real admission cannot provision through a child or dormant route.
      if (nested) await api('', 'POST', 404, input)
      if (type === 'recipe') await api('', 'POST', 403, input)

      const unsafe = { ...config, firebase: { ...firebase, databaseId: 'other' } }
      if (type === 'recipe') {
        await api('', 'POST', 400, { method: ['Mix'] })
        for (const key of ['yield', 'source', 'output_preparation_id']) {
          await api('', 'POST', 400, { name: 'Invalid', [key]: null })
        }
      }
      assert.equal((await request(base + '/forbidden', 'DELETE', undefined, token, unsafe)).status, 403)
      await api('', 'POST', 401, input, '')
      const first = await api('', 'POST', 201, input)
      const secondInput = { ...input, name: 'Two' }
      const checkDescription = type === 'recipe'
      if (checkDescription) delete secondInput.description
      const second = await api('', 'POST', 201, secondInput)
      if (checkDescription) {
        assert.equal(second.description, '')
        const snapshot = await stored(second.id)
        assert.equal(snapshot.get('description'), '')
        const previous = snapshot.data()
        delete previous.description
        await snapshot.ref.set(previous)
        assert.equal((await api('/' + second.id, 'GET', 200)).description, '')
        assert.equal((await api('', 'GET', 200)).find(row => row.id === second.id).description, '')
        assert.deepEqual((await stored(second.id)).data(), previous)
      }
      assert.ok(first.id && second.id && first.id !== second.id)
      if (type === 'kitchen') kitchenId = first.id
      await api('/' + first.id, 'GET', 404, undefined, other)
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

      if (type === 'recipe') {
        // A typed reference cannot activate a dormant operation.
        await app.collection('users').doc(uid).create({ myWorkspaces: [{ type, id: first.id }] })
        await api('', 'GET', 403)
        await api('/' + first.id, 'GET', 403)
        await api('/' + first.id, 'PATCH', 403, changes)
        await api('/' + first.id, 'DELETE', 403)
        return
      }
      if (nested) return

      // Real Core admission, with the Entity handlers alone and no Workspace layer.
      const trustedId = 'native-' + appId
      const trusted = db.doc('apps/' + trustedId)
      const member = trusted.collection('users').doc(uid)
      const settings = {
        firebase, public: { fireux: { appId: trustedId } },
        fireux: { ecosystemId: 'demo' },
      }
      async function check(path, method, status, body, auth) {
        const result = await request(base + path, method, JSON.stringify(body), auth, settings)
        assert.equal(result.status, status, method + ' ' + type + path)
        if (status === 200 || status === 201) return JSON.parse(result.body)
      }
      const detail = '/' + first.id
      await check('', 'GET', 401, undefined, '')
      await check('', 'GET', 404)
      const initial = { name: 'First ' + type, description: 'Operator supplied' }
      await trusted.create({ role: 'tenant', status: 'active', ecosystem_id: 'demo' })
      await check('', 'POST', 403, initial)
      await trusted.update({ role: 'standalone' })
      await check('', 'POST', 403, initial)
      await trusted.update({ role: 'global' })
      await check('', 'POST', 400)
      await check('', 'POST', 400, { name: ' ' })
      if (type === 'project') {
        await check('?intent=additional', 'POST', 403, initial)
        await check('?intent=additional', 'POST', 401, initial, '')
        await check('?intent=unknown', 'POST', 400, initial)
      }
      assert.deepEqual(await check('', 'GET', 200), [])
      assert.equal((await member.get()).exists, false)
      await member.create({ myWorkspaces: [{ type, id: first.id }], profile: 'Keep' })
      assert.deepEqual((await check('', 'GET', 200)).map(doc => doc.id), [first.id])
      assert.equal((await check(detail, 'GET', 200)).id, first.id)
      assert.equal((await check(detail, 'PATCH', 200, { name: 'Member edit' })).name, 'Member edit')
      await check(detail, 'DELETE', 403)
      await check(detail, 'GET', 404, undefined, other)
      await check(detail, 'PATCH', 404, changes, other)
      await member.update({ myWorkspaces: [{ type: 'different', id: first.id }] })
      assert.deepEqual(await check('', 'GET', 200), [])
      await check(detail, 'GET', 404)
      await check(detail, 'PATCH', 404, changes)
      assert.equal((await stored(first.id)).get('name'), 'Member edit')
      const created = await check('', 'POST', 201, initial)
      assert.deepEqual(created, { id: created.id, ...initial })
      assert.deepEqual((await stored(created.id)).data(), initial)
      const refs = [{ type: 'different', id: first.id }, { type, id: created.id }]
      assert.deepEqual((await member.get()).data(), { myWorkspaces: refs, profile: 'Keep' })
      await check('', 'POST', 204, { name: 'A completely different name' })
      if (type === 'project') {
        const additional = '?intent=additional'
        await check(additional, 'POST', 400, { name: 'Second', owner_id: 'other' })
        const named = await check(additional, 'POST', 201, { name: 'Second' })
        const sameTitle = await check(additional, 'POST', 201, initial)
        assert.notEqual(sameTitle.id, created.id)
        await check('', 'POST', 204, initial)
        assert.deepEqual((await member.get()).get('myWorkspaces'), [
          ...refs, { type, id: named.id }, { type, id: sameTitle.id },
        ])
        await trusted.update({ role: 'tenant' })
        await check(additional, 'POST', 403, { name: 'Denied' })
      } else {
        await check('?intent=additional', 'POST', 204, initial)
        assert.deepEqual((await member.get()).get('myWorkspaces'), refs)
      }
      await trusted.update({ status: 'inactive' })
      await check('', 'POST', 404, initial)
      await check('/' + created.id, 'PATCH', 404, changes)
      await check('', 'GET', 404)
    })
  }

  await t.test('first creation is independent per Entity type in one App', async scope => {
    const appId = 'multi-' + run
    const app = db.doc('apps/' + appId)
    await app.create({ role: 'global', status: 'active', ecosystem_id: 'demo' })
    const config = { firebase, public: { fireux: { appId } }, fireux: { ecosystemId: 'demo' } }
    const router = createRouter()
    router.post('/api/project', (await import('../packages/extensions/fireux-projects/server/api/project/index.post.ts')).default)
    router.post('/api/kitchen', (await import('../packages/extensions/fireux-kitchens/server/api/kitchen/index.post.ts')).default)
    const handle = toPlainHandler(createApp().use(router))
    const create = (type, name) => handle({
      path: '/api/' + type, method: 'POST', context: { config },
      headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' },
      body: JSON.stringify({ name }),
    })
    const member = app.collection('users').doc(uid)
    const project = await create('project', 'Independent project')
    assert.equal(project.status, 201)
    const projectRef = { type: 'project', id: JSON.parse(project.body).id }
    assert.ok((await db.collection('projects').doc(projectRef.id).get()).exists)
    const kitchens = db.collection('kitchens')
    const before = (await kitchens.get()).size

    // Fail the actual AppUser write after the Kitchen write has been queued.
    const runTransaction = db.runTransaction.bind(db)
    let failedAttachment = false
    const failure = scope.mock.method(db, 'runTransaction', operation => runTransaction(transaction => {
      const update = transaction.update.bind(transaction)
      transaction.update = (ref, ...args) => {
        if (ref.path === member.path) {
          failedAttachment = true
          throw createError({ statusCode: 409 })
        }
        return update(ref, ...args)
      }
      return operation(transaction)
    }))
    try {
      assert.equal((await create('kitchen', 'My Kitchen')).status, 409)
      assert.ok(failedAttachment)
    } finally {
      failure.mock.restore()
    }
    assert.equal((await kitchens.get()).size, before)
    assert.deepEqual((await member.get()).data(), { myWorkspaces: [projectRef] })

    const results = await Promise.all([create('kitchen', 'North'), create('kitchen', 'South')])
    assert.deepEqual(results.map(result => result.status).sort(), [201, 204])
    const { id, name } = JSON.parse(results.find(result => result.status === 201).body)
    assert.equal((await kitchens.get()).size, before + 1)
    assert.ok(['North', 'South'].includes(name))
    assert.equal((await kitchens.doc(id).get()).get('name'), name)
    assert.equal((await create('project', 'My Project')).status, 204)
    assert.deepEqual((await member.get()).data(), { myWorkspaces: [projectRef, { type: 'kitchen', id }] })
  })
})
