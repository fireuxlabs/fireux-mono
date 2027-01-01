// tests/menu-import.test.js
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { after, test } from 'node:test'

const { readEntityFields } = await import('../packages/core/fireux-core/shared/utils/entity-fields.ts')
const { isFirestoreDocumentId } = await import('../packages/core/fireux-core/shared/utils/firestore-document-id.ts')

Object.assign(globalThis, { readEntityFields, isFirestoreDocumentId })
after(() => {
  delete globalThis.readEntityFields
  delete globalThis.isFirestoreDocumentId
})

const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (context.parentURL?.endsWith('.ts') && specifier.startsWith('.') && !specifier.endsWith('.ts')) return next(specifier + '.ts', context)
    return next(specifier, context)
  },
})
const { parseMenu, scanLines, pdfLines } = await import('../packages/extensions/fireux-kitchens/entities/Menu/client/extract.ts')
const { importMenu } = await import('../packages/extensions/fireux-kitchens/entities/Menu/server/import.ts')
hooks.deregister()

function kitchen(records = [], currency = 'CHF') {
  const items = new Map(records)
  const menus = new Map([['existing', { name: 'Food', items: [], published: false }]])
  const reference = { id: 'A', parent: { path: 'kitchens' }, collection: name => {
    const store = name === 'items' ? items : menus
    return { select: () => store, doc: (id = crypto.randomUUID()) => ({ store, id }) }
  } }
  const transaction = {
    getAll: async parent => {
      assert.equal(parent, reference)
      return [{ exists: true, data: () => ({ identity: { currency } }) }]
    },
    get: async store => {
      if (store.store) return { data: () => store.store.get(store.id) }
      return { docs: [...store].map(([id, data]) => ({ id, data: () => data, get: key => data[key] })) }
    },
    create: ({ store, id }, fields) => { assert.ok(!store.has(id)); store.set(id, fields) },
  }
  return { reference, transaction, items, menus }
}

const read = (...lines) => parseMenu(lines.map(text => ({ text, size: 0 })))
const request = draft => ({ source: 'a'.repeat(64), description: '', ...draft })

test('Menu import preserves serving prices, extras, sections and shared preparations', async () => {
  const document = [
    ['Friday Tapas', 20], ['House favourites'], ['Hot tapas', 15], ['Patatas Bravas', 11, '9.50'],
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
  assert.equal(draft.description, 'House favourites')
  assert.equal(draft.currency, 'CHF')
  assert.deepEqual(draft.sections.map(s => s.name), ['Hot tapas', 'Sharing dishes', 'Wines'])
  const [small, large, wine] = draft.sections.flatMap(s => s.rows)

  assert.deepEqual([small.price, large.price], ['9.50', '18.00'])
  assert.deepEqual(small.extras, [{ name: 'Extra aioli', price: '1.50' }])
  assert.equal(wine.category, 'drink')
  assert.deepEqual(wine.options, [{ name: 'Glass', price: '7.50' }, { name: 'Bottle', price: '48.00' }])
  const fixture = kitchen()
  const result = await importMenu(fixture.reference, fixture.transaction, request(draft))
  assert.equal(result.itemCount, 2)
  const menu = fixture.menus.get(result.id)
  assert.equal(menu.published, false)
  assert.equal(menu.description, 'House favourites')
  assert.equal(menu.items[0].item_id, menu.items[1].item_id)
  assert.notEqual(menu.items[0].id, menu.items[1].id)
  assert.equal(menu.items[1].name, large.name)
  assert.deepEqual(menu.items[2].options.map(o => o.price), [7.5, 48])
  assert.equal(menu.items[0].extras[0].price, 1.5)
  assert.deepEqual(fixture.menus.get('existing').items, [])
  assert.deepEqual(await importMenu(fixture.reference, fixture.transaction, request(draft)), { id: result.id, existing: true })
  assert.equal(fixture.menus.size, 2)

  const words = [1, 2, 3, 4].flatMap(n => [[20, 'Toast'], [450, '6.50'], [530, 'Juice'], [940, '4.00']]
    .map(([x, word]) => [5, 1, 1, 1, n, 1, x, n * 30, 35, 20, 90, word].join('\t')))
  assert.deepEqual(scanLines(words.join('\n'), 1000).map(l => l.text), [
    ...Array(4).fill('Toast 6.50'), ...Array(4).fill('Juice 4.00'),
  ])
})

test('currency, distinct preparations, unpriced bread, repeated servings and mixed categories', async () => {
  const draft = read('Brasserie', 'Starters', 'Soup €12.50', 'Bread', 'Pâté €8', 'with mushrooms', 'Pâté €9',
    'with liver', 'Mains', 'Soup 17 €', 'Getränke', 'Bier €4,50', 'Wasser €0', 'Merchandise', 'Tasche €12')
  assert.equal(draft.currency, 'EUR')
  assert.ok(draft.checks.includes('“Bread” will have no price.'))
  const fixture = kitchen([], 'EUR')
  const { id } = await importMenu(fixture.reference, fixture.transaction, request(draft))
  const menu = fixture.menus.get(id)
  assert.deepEqual(menu.items.map(i => i.price), [12.5, undefined, 8, 9, 17, 4.5, 0, 12])
  assert.equal(menu.items[0].item_id, menu.items[4].item_id)
  assert.deepEqual([...fixture.items.values()].map(i => [i.name, i.description, i.category]), [
    ['Soup', '', 'food'], ['Bread', '', 'food'], ['Pâté', 'with mushrooms', 'food'], ['Pâté', 'with liver', 'food'],
    ['Bier', '', 'drink'], ['Wasser', '', 'drink'], ['Tasche', '', 'merchandise'],
  ])
})

test('catalogue matching uses complete identities and rejects stale or ambiguous links before writing', async () => {
  const fields = { name: 'Pâté', category: 'food', description: 'with liver' }
  const fixture = kitchen([['same-prefix-1', fields], ['same-prefix-2', { ...fields, description: 'with mushrooms' }]])
  const body = request(read('Lunch', 'Mains', 'Pâté CHF 12', 'with mushrooms'))
  const { id } = await importMenu(fixture.reference, fixture.transaction, body)
  assert.equal(fixture.menus.get(id).items[0].item_id, 'same-prefix-2')
  assert.equal(fixture.items.size, 2)
  const legacy = kitchen([['original', { name: 'Pâté', description: 'with mushrooms' }]])
  const reused = await importMenu(legacy.reference, legacy.transaction, body)
  assert.equal(legacy.menus.get(reused.id).items[0].item_id, 'original')
  assert.equal(legacy.items.size, 1)
  const conflict = kitchen([['a', fields], ['b', fields]])
  const ambiguous = request(read('Lunch', 'Mains', 'Salad CHF 7', 'Pâté 12', 'with liver'))
  await assert.rejects(importMenu(conflict.reference, conflict.transaction, ambiguous), { statusCode: 409 })
  assert.equal(conflict.items.size, 2)
  assert.equal(conflict.menus.size, 1)
  body.sections[0].rows[0].link = 'item:same-prefix-1'
  const invalid = kitchen()
  await assert.rejects(importMenu(invalid.reference, invalid.transaction, body), { statusCode: 400 })
})

test('servings, diameters, vintages, volumes and table numbers are not inferred prices', () => {
  for (const line of ['Serves 2', 'Pizza Ø 32', 'Wine 2021', 'Beer 0,33', 'Bottle 750', 'Table 12']) {
    assert.throws(() => read('Lunch', 'Mains', 'Bread CHF 3', line), /a price\?/, line)
  }
  const draft = read('Lunch', 'Drinks', 'Wine CHF 2021', 'Beer CHF 0,33')
  assert.deepEqual(draft.sections[0].rows.map(row => row.price), ['2021', '0.33'])
})

test('commercial conflicts, currency mismatches and unreadable prices fail closed', async () => {
  assert.throws(() => read('Mains', 'Steak 22', 'Small 12 / Large 28'), /either one price/)
  assert.throws(() => read('Mains', 'Fish €7', 'Soup CHF 8'), /currency/)
  assert.throws(() => read('Mains', 'Fish $7'), /ambiguous/)
  assert.throws(() => read('Mains', 'Fish £7.125'), /amount/)
  assert.throws(() => read('Mains', 'Fish 7', 'a'.repeat(501)), /merged/)
  assert.equal(read('Mains', 'Fish £7').currency, 'GBP')
  assert.equal(read('Mains', 'Fish CHF 7.–').sections[0].rows[0].price, '7')
  const fixture = kitchen()
  const body = request(read('Winter', 'Mains', 'Steak €12'))
  await assert.rejects(importMenu(fixture.reference, fixture.transaction, body), { statusCode: 409 })
  body.currency = 'CHF'
  body.sections[0].rows[0].options = [{ name: 'Small', price: '5' }]
  await assert.rejects(importMenu(fixture.reference, fixture.transaction, body), { statusCode: 400 })
  fixture.transaction.get = () => { throw new Error('Access denied') }
  await assert.rejects(importMenu(fixture.reference, fixture.transaction, body), /Access denied/)
  assert.equal(fixture.items.size, 0)
  assert.equal(fixture.menus.size, 1)
})

test('short PDF with large headings preserves an unpriced Item at body size for review', () => {
  const draft = parseMenu([
    ['Harbour Dinner', 26], ['Starters', 20], ['Lobster Soup CHF 16.00', 14],
    ['Bread', 14], ['Drinks', 20], ['Orange Juice CHF 4.50', 14],
  ].map(([text, size]) => ({ text, size })))
  assert.ok(draft.checks.includes('“Bread” will have no price.'))
  assert.deepEqual(draft.sections[0].rows.map(r => [r.name, r.description, r.price]), [
    ['Lobster Soup', '', '16.00'], ['Bread', '', ''],
  ])
  assert.throws(() => read('Starters', 'Toast CHF 8', 'Soup -4'), /amount/)
  assert.equal(read('Dinner', 'Mains', 'Toast 8').currency, undefined)
})

test('named additions, missing catalogue evidence and unassigned charges', async () => {
  const draft = read('Lunch', 'Mains', 'Burger CHF 15', 'Add pickles | Cheese Each 1.50')
  const dish = draft.sections[0].rows[0]
  assert.deepEqual(dish.extras, [{ name: 'pickles', price: '1.50' }, { name: 'Cheese', price: '1.50' }])
  const fixture = kitchen([['old', { name: 'Burger', description: '', category: 'food' }]])
  await assert.rejects(importMenu(fixture.reference, fixture.transaction, request(draft)), { statusCode: 409 })
  assert.equal(fixture.menus.size, 1)
  assert.throws(() => read('Mains', 'Burger £15', 'Add pickles (£3)'), /amount/)
})

test('a repeated page title preserves the current section and classification', () => {
  const title = { text: 'Winter Lunch', size: 32 }
  const draft = parseMenu([title, { text: 'Getränke', size: 16 }, { text: 'Saft - €4', size: 12 },
    title, { text: 'Schorle - €4.50', size: 12 }])
  assert.deepEqual(draft.checks, [])
  assert.equal(draft.sections.length, 1)
  assert.deepEqual(draft.sections[0].rows.map(r => [r.name, r.category]), [['Saft', 'drink'], ['Schorle', 'drink']])
})

test('only the decisions that need confirmation are listed', () => {
  const draft = parseMenu([
    { text: 'Winter Lunch', size: 24 },
    { text: 'Starters', size: 16 },
    { text: 'Bier CHF 5', size: 12, uncertain: true },
    { text: 'Bread', size: 12 },
  ])
  assert.deepEqual(draft.checks, [
    'Unclear print: “Bier 5”',
    '“Bier” in “Starters” will be classified as drink.',
    '“Bread” will have no price.',
  ])
  assert.deepEqual(read('Dinner', 'Mains', 'Soup CHF 0').checks, [])
})

test('an import cannot select its Kitchen or reopen a damaged Menu', async () => {
  const { reference, transaction, menus } = kitchen()
  const body = request(read('Lunch', 'Mains', 'Soup CHF 11'))
  await assert.rejects(importMenu(reference, transaction, { ...body, kitchen_id: 'B' }), { statusCode: 400 })
  const { id } = await importMenu(reference, transaction, body)
  menus.get(id).items = null
  await assert.rejects(importMenu(reference, transaction, body), { statusCode: 409 })
  assert.equal(menus.size, 2)
})

test('a matching Item with a contradictory Kitchen or unusable ID blocks the entire import', async () => {
  const cake = { name: 'Cake', description: 'with apple', category: 'food', kitchen_id: 'B' }
  const fixture = kitchen([['cake', cake]])
  const draft = request(read('Lunch', 'Desserts', 'Ice cream CHF 4', 'Cake CHF 7', 'with apple'))
  await assert.rejects(importMenu(fixture.reference, fixture.transaction, draft), { statusCode: 409 })
  assert.equal(fixture.items.size, 1)
  assert.equal(fixture.menus.size, 1)
  cake.kitchen_id = 'A'
  const { id } = await importMenu(fixture.reference, fixture.transaction, draft)
  assert.equal(fixture.menus.get(id).items[1].item_id, 'cake')
  const invalid = kitchen([[' old ', cake]])
  await assert.rejects(importMenu(invalid.reference, invalid.transaction, draft), { statusCode: 409 })
  assert.equal(invalid.items.size, 1)
  assert.equal(invalid.menus.size, 1)
})
