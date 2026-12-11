import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import { compileFunction } from 'node:vm'
import { computed, ref } from 'vue'

function load(path, result, dependencies, component = false) {
  let source = readFileSync(new URL(path, import.meta.url), 'utf8')
  if (component)
    source = source.split('<script setup lang="ts">')[1].split('</script>')[0]
  source = stripTypeScriptTypes(source)
    .replace(/^import[\s\S]*?from ['"][^'"]+['"];?\n/gm, '')
    .replace(/^export /gm, '')
  return compileFunction(
    `${source}; return ${result}`,
    Object.keys(dependencies)
  )(...Object.values(dependencies))
}

const useCollectionSearch = load(
  '../../../../core/fireux-core/src/runtime/composables/shared/useCollectionSearch.ts',
  'useCollectionSearch',
  { computed, ref }
)
function collectionView(items) {
  const index = {
    collection: ref(items),
    directoryOutcome: ref({ kind: 'list' }),
    hasMore: ref(false),
  }
  const view = load(
    '../runtime/menu/components/Collection/Index.vue',
    '{ query, variant, variantIcon, nextVariantLabel, toggleVariant, visibleItems, visibleCount, showSearchInput }',
    {
      computed,
      ref,
      defineProps: () => ({ index }),
      withDefaults: (props, defaults) => ({ ...defaults, ...props }),
      useCollectionSearch,
      useDiagnosticsCollectionJson: (collection) => ({
        devJsonData: collection,
      }),
    },
    true
  )
  return { ...view, index }
}
const menus = [
  {
    id: 'food',
    name: 'Comida Casera',
    description: 'Swiss Alpine Tapas',
    status: 'published',
    source: { kitchen_name: 'La Tapberne' },
  },
  {
    id: 'pdf',
    name: 'Wine list',
    description: 'Local wines',
    status: 'published',
    kind: 'doc',
  },
]

test('collection search keeps real Menu and Kitchen fields and view switching', () => {
  const view = collectionView(menus)
  for (const query of ['COMIDA', 'alpine', 'tapberne', 'food']) {
    view.query.value = query
    assert.deepEqual(
      view.visibleItems.value.map((menu) => menu.id),
      ['food']
    )
  }
  view.query.value = 'wine'
  assert.deepEqual(
    view.visibleItems.value.map((menu) => menu.id),
    ['pdf']
  )
  view.query.value = ''
  assert.equal(view.visibleCount.value, 2)
  assert.equal(view.variant.value, 'preview')
  assert.equal(view.variantIcon.value, 'i-lucide-panels-top-left')
  assert.equal(view.nextVariantLabel.value, 'cell')
  for (const [expected, icon, next] of [
    ['cell', 'i-lucide-list', 'pill'],
    ['pill', 'i-lucide-layout-grid', 'preview'],
    ['preview', 'i-lucide-panels-top-left', 'cell'],
  ]) {
    view.toggleVariant()
    assert.equal(view.variant.value, expected)
    assert.equal(view.variantIcon.value, icon)
    assert.equal(view.nextVariantLabel.value, next)
  }
})

test('collection search follows live records without fabricated availability or counts', () => {
  const view = collectionView(menus)
  for (const query of ['true', '0']) {
    view.query.value = query
  }
  view.query.value = 'comida'
  view.index.collection.value = [{ ...menus[0], name: 'Dinner' }]
  view.query.value = 'dinner'
  assert.equal(view.visibleCount.value, 1)
  view.index.collection.value = []
})

test('search visibility still waits for all pages and more than fifteen records', () => {
  const view = collectionView(
    Array.from({ length: 16 }, (_, i) => ({ ...menus[0], id: String(i) }))
  )
  assert.equal(view.showSearchInput.value, true)
  view.index.hasMore.value = true
  assert.equal(view.showSearchInput.value, false)
  view.index.hasMore.value = false
  view.index.collection.value.pop()
  assert.equal(view.showSearchInput.value, false)
})
