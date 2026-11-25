import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import { compileFunction } from 'node:vm'
import { computed, ref, reactive } from 'vue'

function compile(source, name, dependencies) {
  const code = source
    .replace(/^import[\s\S]*?from ['"][^'"]+['"];?\n/gm, '')
    .replace(/^export /gm, '')
  return compileFunction(
    `${stripTypeScriptTypes(code)};return ${name}`,
    Object.keys(dependencies)
  )(...Object.values(dependencies))
}
function collection(apps) {
  const props = reactive({ apps, hasMore: true })
  const source = readFileSync(
    new URL('../runtime/app/components/Collection/Index.vue', import.meta.url),
    'utf8'
  ).match(/<script setup[^>]*>([\s\S]*?)<\/script>/)[1]
  const state = compile(source, '({ query, visibleItems, countLabel })', {
    computed,
    ref,
    defineProps: () => props,
  })
  return { state, props }
}
test('App discovery searches declared copy and returns the original App records', () => {
  const apps = Array.from({ length: 1000 }, (_, i) => ({
    id: `private-record-${i}`,
    name: `Studio ${i}`,
    short_name: `S${i}`,
    tagline: i % 2 ? 'Restaurant tools' : 'Property tools',
    description: `Description ${i}`,
    ecosystem_id: `ecosystem-${i % 10}`,
    context: 'privateoperatorsecret',
    status: 'archived',
    role: 'tenant',
    media: { logo_url: 'https://hiddenassetkeyword.test/logo.png' },
  }))
  const h = collection(apps)
  const originals = new Map(h.props.apps.map(app => [app.id, app]))
  for (const query of [
    '',
    '  RESTAURANT  ',
    'property',
    'S42',
    'Description 19',
    'ecosystem-4',
    'hiddenassetkeyword',
    'privateoperatorsecret',
    'private-record',
    'archived',
  ]) {
    h.state.query.value = query
    const term = query.trim().toLowerCase()
    const expected = apps.filter(
      (app) =>
        !term ||
        [
          app.name,
          app.short_name,
          app.tagline,
          app.description,
          app.ecosystem_id,
        ]
          .join(' ')
          .toLowerCase()
          .includes(term)
    )
    assert.deepEqual(
      h.state.visibleItems.value.map((card) => card.id),
      expected.map((app) => app.id)
    )
    for (const [index, app] of h.state.visibleItems.value.entries()) {
      assert.equal(app, originals.get(expected[index].id))
    }
    assert.match(h.state.countLabel.value, /loaded$/)
  }
  h.state.query.value = 'Studio 999'
  assert.equal(h.state.visibleItems.value.length, 1)
  h.props.apps = apps.filter((app) => app.id !== 'private-record-999')
  assert.equal(h.state.visibleItems.value.length, 0)
  h.props.hasMore = false
  assert.doesNotMatch(h.state.countLabel.value, /loaded$/)
})
