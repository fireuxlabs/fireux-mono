// tests/entity-contract.test.js
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { computed, shallowRef, toValue } from 'vue'
import { isFirestoreDocumentId } from '../packages/core/fireux-core/shared/utils/firestore-document-id.ts'

test('Ordinary Entity reads distinguish Collection from an unresolved or changing Detail ID', async t => {
  const entities = {
    Project: 'projects', Product: 'products', Kitchen: 'kitchens', Item: 'kitchens',
    Business: 'businesses', Supplier: 'suppliers', Place: 'places', Ingredient: 'kitchens',
    Shop: 'marketplace', BlogPost: 'blogs', Job: 'jobs',
    Menu: 'kitchens', Recipe: 'kitchens', Client: 'clients', Portfolio: 'portfolios', Property: 'properties',
  }
  const capture = transport => (url, options) => ({
    transport,
    path: () => toValue(url),
    enabled: () => toValue(options.enabled ?? true),
  })
  const imports = {
    computed, toValue, isFirestoreDocumentId, useNuxtApp: () => ({}),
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
    const nested = entity === 'Item' || entity === 'Menu'
    const parent = shallowRef('first')
    const api = nested ? module[name](parent) : module[name]()
    assert.deepEqual(Reflect.ownKeys(api), entity === 'Project' ? ['read', 'update'] : ['read'], name)

    const resource = entity.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
    const path = nested ? '/api/kitchen/first/' + resource + 's' : '/api/' + resource
    const collection = api.read()
    const id = shallowRef()
    const detail = api.read(id)
    const transport = nested || entity === 'Recipe' ? 'private' : 'ordinary'
    assert.equal(collection.transport, transport)
    assert.equal(detail.transport, transport)
    assert.equal(collection.path(), path)
    assert.equal(collection.enabled(), true)
    assert.equal(detail.enabled(), false)
    for (const invalid of ['.', '..', 'a/b']) {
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
      parent.value = 'other kitchen'
      assert.equal(detail.path(), '/api/kitchen/other%20kitchen/' + resource + 's/second')
    }
  }
})
