// tests/menu-import.test.js
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { test } from 'node:test'

test('Menu import preserves serving prices, extras, sections and shared preparations', async t => {
  const hooks = registerHooks({
    resolve(specifier, context, next) {
      if (specifier === './import' && context.parentURL?.endsWith('/Menu/shared/extract.ts')) return next('./import.ts', context)
      return next(specifier, context)
    },
  })
  t.after(() => hooks.deregister())
  const { parseMenu, scanLines, pdfLines } = await import('../packages/extensions/fireux-kitchens/entities/Menu/shared/extract.ts')
  const { suggestItems } = await import('../packages/extensions/fireux-kitchens/entities/Menu/shared/import.ts')
  const document = [
    ['Friday Tapas', 20], ['Hot tapas', 15], ['Patatas Bravas', 11, '9.50'],
    ['Potatoes and aioli'], ['Extra aioli +1.50'], ['Sharing dishes', 15],
    ['Patatas Bravas to share', 11, '18.00'], ['Potatoes and aioli'],
    ['Wines', 15], ['Rioja', 11], ['Glass 7,50 / Bottle 48.00'], ['Prices in CHF'],
  ]
  const runs = document.flatMap(([text, size = 9, price], i) => {
    const line = { text, size, x: 10, y: 500 - i * 20 }
    return price ? [line, { ...line, x: 200, text: price }] : [line]
  })
  const draft = parseMenu(pdfLines(runs, 500))
  const split = runs.findIndex(r => r.text === 'Wines')
  const pages = [runs.slice(0, split), runs.slice(split)].flatMap(page => pdfLines(page, 500))
  const combined = parseMenu(pages)
  assert.deepEqual(combined.sections.flatMap(s => s.rows.map(r => r.name)), ['Patatas Bravas', 'Patatas Bravas to share', 'Rioja'])
  assert.throws(() => parseMenu([...pages, { text: 'Prices in EUR', size: 9 }]), /more than one currency/)
  assert.equal(draft.name, 'Friday Tapas')
  assert.equal(draft.currency, 'CHF')
  assert.deepEqual(draft.sections.map(s => s.name), ['Hot tapas', 'Sharing dishes', 'Wines'])
  const [small, large, wine] = draft.sections.flatMap(s => s.rows)
  suggestItems(draft.sections, [])
  assert.equal(large.link, 'row:' + small.key)
  assert.deepEqual([small.price, large.price], ['9.50', '18.00'])
  assert.deepEqual(small.extras, [{ name: 'Extra aioli', price: '1.50' }])
  assert.equal(wine.category, 'drink')
  assert.deepEqual(wine.options, [{ name: 'Glass', price: '7.50' }, { name: 'Bottle', price: '48.00' }])
  suggestItems(draft.sections, [{ name: 'Patatas bravas', category: 'food', id: 'potatoes' }])
  assert.deepEqual([small.link, large.link], ['item:potatoes', 'item:potatoes'])

  const words = [1, 2, 3, 4].flatMap(n => [[20, 'Toast'], [450, '6.50'], [530, 'Juice'], [940, '4.00']]
    .map(([x, word]) => [5, 1, 1, 1, n, 1, x, n * 30, 35, 20, 90, word].join('\t')))
  assert.deepEqual(scanLines(words.join('\n'), 1000).map(l => l.text), [
    ...Array(4).fill('Toast 6.50'), ...Array(4).fill('Juice 4.00'),
  ])
})
