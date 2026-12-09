// packages/extensions/fireux-kitchens/src/test/native-item-selling-terms.test.mjs
import assert from 'node:assert/strict'
import test from 'node:test'
import { FieldValue } from 'firebase-admin/firestore'
import { createItem } from '../../entities/Kitchen/records/Item/server/create.ts'
import { readItemInput } from '../../entities/Kitchen/records/Item/server/input.ts'
import { projectItem } from '../../entities/Kitchen/records/Item/shared/item.model.ts'
import { updateItem } from '../../entities/Kitchen/records/Item/server/update.ts'

function fixture(stored) {
  const writes = []
  const item = { id: 'item' }
  const reference = {
    id: 'kitchen',
    collection: () => ({ doc: () => item }),
    firestore: {
      runTransaction: async (run) => run({
        get: async (target) => target === item
          ? { exists: true, get: (key) => stored[key], data: () => stored }
          : { get: () => 'owner' },
        create: (target, fields) => writes.push({ target, fields }),
        update: (target, fields) => writes.push({ target, fields }),
      }),
    },
  }
  return { reference, item, writes }
}

test('native Item commands accept basic pricing and reject choice authoring', async () => {
  const { reference, item, writes } = fixture({})
  const fields = { price: 4, currency_code: 'CHF' }
  await createItem(reference, 'owner', { name: 'Lamp', ...fields })
  assert.deepEqual(writes, [{ target: item, fields: { name: 'Lamp', ...fields } }])
  assert.throws(() => readItemInput({ ...fields, choice_groups: [] }), { statusCode: 400 })
  assert.throws(() => readItemInput({ ...fields, price: 4.001 }), { statusCode: 400 })
  assert.throws(() => readItemInput({ ...fields, currency_code: 'ZZZ' }), { statusCode: 400 })
  assert.throws(() => readItemInput({ ...fields, currency_code: null }), { statusCode: 400 })
  assert.throws(() => readItemInput({ price: 4 }), { statusCode: 400 })
  assert.throws(() => readItemInput({ currency_code: 'CHF' }), { statusCode: 400 })
  assert.throws(() => readItemInput({ price: null, currency_code: 'CHF' }), { statusCode: 400 })
  assert.throws(() => readItemInput({ sellingTerms: fields }), { statusCode: 400 })
})

test('identity edits preserve stored terms and basic pricing cannot change them', async () => {
  for (const [key, value] of [
    ['choice_groups', [{ id: 'size' }]],
    ['price_options', [{ price: 13 }]],
    ['add_ons', 'needs review'],
    ['choiceGroups', [{ id: 'size' }]],
    ['priceOptions', [{ price: 13 }]],
    ['addOns', [{ price: 2 }]],
  ]) {
    const { reference, item, writes } = fixture({ [key]: value, price: 10, currency_code: 'CHF' })
    await assert.rejects(updateItem(reference, 'other', 'item', { name: 'Renamed' }), { statusCode: 404 })
    const record = await updateItem(reference, 'owner', 'item', { name: 'Renamed' })
    assert.deepEqual(writes, [{ target: item, fields: { name: 'Renamed' } }])
    assert.equal(Object.hasOwn(record, key), false)
    assert.equal(record.price, 10)
    for (const pricing of [{ price: 18, currency_code: 'CHF' }, { price: null, currency_code: null }]) {
      await assert.rejects(
        updateItem(reference, 'owner', 'item', pricing),
        { statusCode: 409 },
      )
    }
    assert.equal(writes.length, 1)
  }
})

test('basic price can be replaced and cleared on an Item with no choices', async () => {
  const { reference, item, writes } = fixture({ price: 10, currency_code: 'CHF', choice_groups: [] })
  const changed = await updateItem(reference, 'owner', 'item', { price: 0, currency_code: 'EUR' })
  assert.deepEqual(writes[0], { target: item, fields: { price: 0, currency_code: 'EUR' } })
  assert.equal(changed.price, 0)
  const cleared = await updateItem(reference, 'owner', 'item', { price: null, currency_code: null })
  assert.deepEqual(writes[1], {
    target: item,
    fields: { price: FieldValue.delete(), currency_code: FieldValue.delete() },
  })
  assert.equal(cleared.price, undefined)
  assert.equal(cleared.currency_code, undefined)
})

test('native projection keeps recorded and fallback currency and normalizes images', () => {
  for (const item_kind of ['food', 'drink', 'merchandise']) {
    assert.equal(projectItem('item', { name: 'Item', item_kind }).item_kind, item_kind)
  }
  assert.equal(projectItem('item', { item_kind: 'other' }).item_kind, undefined)
  assert.equal(projectItem('item', { price: 10, currency_code: 'EUR' }, 'CHF').currency_code, 'EUR')
  assert.equal(projectItem('dish', { price: 10 }, 'CHF').currency_code, 'CHF')
  assert.equal(projectItem('item', { price: '10', currency_code: 'ZZZ' }).price, undefined)
  assert.equal(projectItem('item', { price: '10', currency_code: 'ZZZ' }).currency_code, undefined)
  const image = 'https://example.com/item.jpg'
  assert.equal(projectItem('item', { image }).image, image)
  assert.equal(projectItem('item', {}).image, '')
  assert.equal(projectItem('item', { image: 'http://example.com/item.jpg' }).image, '')
})
