// tests/entity-contract.test.js
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { computed, effectScope, onScopeDispose, shallowRef, toRef, toValue, watch } from 'vue'

test('Each principal Entity composable exposes exactly four operations', async t => {
  const entities = {
    Project: 'projects', Product: 'products', Kitchen: 'kitchens', Item: 'kitchens',
    Menu: 'kitchens', Recipe: 'kitchens', Client: 'clients', Portfolio: 'portfolios', Property: 'properties',
  }
  const operations = ['create', 'delete', 'read', 'update']
  const user = shallowRef()
  const imports = {
    computed, onScopeDispose, toRef, toValue, watch,
    useAuth: () => ({ user }), useNuxtApp: () => ({}),
  }
  for (const [key, value] of Object.entries(imports)) {
    assert.equal(Object.hasOwn(globalThis, key), false)
    globalThis[key] = value
    t.after(() => { delete globalThis[key] })
  }

  const scope = effectScope()
  t.after(() => scope.stop())
  for (const [entity, owner] of Object.entries(entities)) {
    const name = 'use' + entity
    const layer = '../packages/extensions/fireux-' + owner
    const module = await import(layer + '/entities/' + entity + '/composables/' + name + '.ts')
    const scoped = entity === 'Item' || entity === 'Menu'
    const api = scope.run(() => scoped ? module[name]('kitchen') : module[name]())
    assert.deepEqual(Reflect.ownKeys(api).sort(), operations, name)
    for (const key of operations) assert.equal(typeof api[key], 'function', name + '.' + key)
  }
})
