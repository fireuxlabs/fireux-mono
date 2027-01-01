// tests/entity-contract.test.js
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { test } from 'node:test'
import { computed, shallowRef, toValue } from 'vue'

test('Ordinary Entity reads distinguish Collection from an unresolved or changing Detail ID', async t => {
  const { isFirestoreDocumentId } = await import('../packages/core/fireux-core/shared/utils/firestore-document-id.ts')
  const entities = {
    Project: 'projects', Product: 'products', Kitchen: 'kitchens', Item: 'kitchens',
    Business: 'businesses', Customer: 'businesses', Enquiry: 'businesses', Supplier: 'suppliers', Place: 'places', Ingredient: 'kitchens',
    Shop: 'marketplace', BlogPost: 'blogs', Job: 'jobs',
    Menu: 'kitchens', Recipe: 'kitchens', Client: 'clients', Portfolio: 'portfolios', Property: 'properties', Agency: 'agencies',
  }
  const capture = transport => (url, options) => ({
    transport,
    path: () => toValue(url),
    enabled: () => toValue(options.enabled ?? true),
  })
  const imports = {
    computed, toValue, isFirestoreDocumentId,
    useNuxtApp: () => ({}),
    useFetch: capture('ordinary'), useFirebaseFetch: capture('private'),
  }
  for (const [key, value] of Object.entries(imports)) {
    assert.equal(Object.hasOwn(globalThis, key), false)
    globalThis[key] = value
    t.after(() => { delete globalThis[key] })
  }

  for (const [entity, owner] of Object.entries(entities)) {
    const name = 'use' + entity
    const layer = '../packages/extensions/fireux-' + owner
    const module = await import(layer + '/entities/' + entity + '/composables/' + name + '.ts')
    const nested = ['Item', 'Menu', 'Customer', 'Enquiry'].includes(entity)
    const parentType = owner === 'businesses' ? 'business' : 'kitchen'
    const parent = shallowRef('first')
    const api = nested ? module[name](parent) : module[name]()
    const principal = ['Agency', 'Business', 'Project', 'Kitchen', 'Client', 'Portfolio', 'Property', 'Supplier'].includes(entity)
    const authoring = ['Ingredient', 'Product', 'Shop', 'BlogPost'].includes(entity)
    const operations = ['read']
    if (principal || nested || authoring) operations.push('create', 'update')
    if (principal || nested) operations.push('delete')
    assert.deepEqual(Reflect.ownKeys(api), operations, name)

    const resource = entity.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
    const plural = entity === 'Enquiry' ? 'enquiries' : resource + 's'
    const path = nested ? '/api/' + parentType + '/first/' + plural : '/api/' + resource
    const collection = api.read()
    const id = shallowRef()
    const detail = api.read(id)
    const transport = nested || entity === 'Recipe' ? 'private' : 'ordinary'
    assert.equal(collection.transport, transport)
    assert.equal(detail.transport, transport)
    assert.equal(collection.path(), path)
    assert.equal(collection.enabled(), true)
    assert.equal(detail.enabled(), false)
    for (const invalid of ['.', '..', 'a/b', ' padded ']) {
      id.value = invalid
      assert.equal(detail.enabled(), false)
    }
    for (const value of ['first entry', 'second']) {
      id.value = value
      assert.equal(detail.enabled(), true)
      assert.equal(detail.path(), path + '/' + encodeURIComponent(value))
    }
    if (nested) {
      parent.value = undefined
      assert.equal(collection.enabled(), false)
      assert.equal(detail.enabled(), false)
      parent.value = 'other parent'
      assert.equal(detail.path(), '/api/' + parentType + '/other%20parent/' + plural + '/second')
    }
  }
})

test('Collection checks the projected ID against the Detail ID convention', async t => {
  const hooks = registerHooks({
    resolve(name, context, next) {
      return next(context.parentURL?.endsWith('.ts') && name.startsWith('.') && !name.endsWith('.ts')
        ? name + '.ts' : name, context)
    },
  })
  t.after(() => hooks.deregister())
  const { createEntityReader } = await import('../packages/core/fireux-core/server/utils/firebase-read.ts')
  const docs = [{ id: ' padded ' }, { id: 'internal space' }, { id: 'excluded' }]
  const db = { collection: () => ({ select: () => ({ get: async () => ({ docs }) }) }) }
  const records = createEntityReader('projects', [], doc => doc.id === 'excluded' ? undefined : { id: doc.id })
  assert.deepEqual(await records.readCollection(db), [{ id: 'internal space' }])

  const labels = createEntityReader('users', [], doc => doc === docs[0] ? { id: 'opaque' } : undefined)
  assert.deepEqual(await labels.readCollection(db), [{ id: 'opaque' }])
})
