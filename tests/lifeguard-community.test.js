// tests/lifeguard-community.test.js
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { effectScope, ref, watch } from 'vue'
import { useCommunityDemo } from '../projects/fireux/lifeguard-community/app/composables/useCommunityDemo.ts'

test('demo participation stays with the signed-in account', async t => {
  const cache = new Map()
  const user = ref(null)
  const auth = { currentUser: null }
  const scope = effectScope()
  const context = {
    watch,
    useCommunityDemo,
    defineNuxtPlugin: plugin => plugin,
    useAuth: () => ({ auth, user }),
    useState(key, initial) {
      if (!cache.has(key)) cache.set(key, ref(initial()))
      return cache.get(key)
    },
  }
  for (const [key, value] of Object.entries(context)) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value })
    t.after(() => original ? Object.defineProperty(globalThis, key, original) : Reflect.deleteProperty(globalThis, key))
  }
  t.after(() => scope.stop())

  const plugin = await import('../projects/fireux/lifeguard-community/app/plugins/community.client.ts')
  scope.run(() => plugin.default.setup())
  const page = useCommunityDemo()
  const count = page.topics.value.length

  function changeUser(account) {
    auth.currentUser = account
    user.value = account
  }

  function participate() {
    page.addTopic({ category: 'Daily practice', title: 'Local', body: 'Example' })
    page.enrol('peer-practice')
    page.complete('peer-practice')
  }

  participate()
  changeUser({ uid: 'guest', isAnonymous: true })
  participate()
  assert.equal(page.topics.value.length, count)
  assert.equal(page.eligibleForCap.value, false)
  changeUser({ uid: 'a', displayName: 'Alice', isAnonymous: false })
  participate()
  const anotherPage = useCommunityDemo()
  assert.equal(anotherPage.topics.value[0].author, 'Alice')
  assert.equal(anotherPage.eligibleForCap.value, true)

  changeUser({ uid: 'b', isAnonymous: false })
  assert.equal(page.topics.value.length, count)
  assert.equal(page.eligibleForCap.value, false)
  participate()
  changeUser(null)
  assert.equal(page.topics.value.length, count)
  changeUser({ uid: 'a', isAnonymous: false })
  assert.deepEqual(page.enrolments.value, {})
})
