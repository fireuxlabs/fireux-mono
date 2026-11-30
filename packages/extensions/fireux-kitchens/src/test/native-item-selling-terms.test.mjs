import assert from 'node:assert/strict'
import test from 'node:test'
import { projectItem } from '../../layer/server/item/read.ts'
import { isItemCurrency, normalizeItemSellingTerms } from '../runtime/kitchen/utils/item-selling-terms.ts'

const sizes = {
  id: 'sizes',
  name: 'Size',
  min: 1,
  max: 1,
  pricing: 'full',
  options: [{ id: 'small', label: '1 dl', price: 6 }, { id: 'large', label: '5 dl', price: 28 }],
}
const extras = {
  id: 'extras',
  name: 'Extras',
  min: 0,
  max: 2,
  pricing: 'additional',
  options: [{ id: 'cheese', label: 'Extra cheese', price: 2 }, { id: 'mushrooms', label: 'Extra mushrooms', price: 1.5 }],
}

test('fixed prices, full-price variants, and additional prices share the authored terms contract', () => {
  assert.deepEqual(normalizeItemSellingTerms({ price: 4, currency_code: 'CHF', choice_groups: [] }), {
    price: 4, currency_code: 'CHF', choice_groups: [],
  })
  assert.deepEqual(normalizeItemSellingTerms({ price: null, currency_code: 'CHF', choice_groups: [sizes] }), {
    currency_code: 'CHF', choice_groups: [sizes],
  })
  assert.deepEqual(normalizeItemSellingTerms({ price: 18, currency_code: 'CHF', choice_groups: [extras] }), {
    price: 18, currency_code: 'CHF', choice_groups: [extras],
  })
  assert.equal(isItemCurrency('CHF'), true)
  assert.equal(isItemCurrency('XXX-INVALID'), false)
  assert.throws(() => normalizeItemSellingTerms({ price: 4.001, currency_code: 'CHF' }), /two decimals/)
  assert.throws(() => normalizeItemSellingTerms({ choice_groups: [extras], currency_code: 'CHF' }), /base price/)
  assert.throws(() => normalizeItemSellingTerms({ price: 4, choice_groups: [sizes], currency_code: 'CHF' }), /choices only/)
  assert.throws(() => normalizeItemSellingTerms({ choice_groups: [{ ...sizes, min: 0 }], currency_code: 'CHF' }), /exactly one/)
  assert.throws(() => normalizeItemSellingTerms({ price: 18, choice_groups: [{ ...extras, max: 3 }], currency_code: 'CHF' }), /selection limits/)
})

test('legacy choice terms stay readable and malformed stored terms are flagged for review', () => {
  const historical = projectItem('tortilla', {
    name: 'Tortilla',
    price: 15,
    price_options: [{ label: 'Large', price: 23 }],
  })
  assert.equal(historical.sellingTermsIssue, 'legacy')
  assert.equal(historical.currency_code, undefined)
  assert.equal(historical.choice_groups[0].options[0].price, 23)
  assert.equal(projectItem('bare-price', { price: 10 }).sellingTermsIssue, undefined)
  assert.equal(projectItem('invalid-price', { price: '10' }).sellingTermsIssue, 'invalid')
  assert.equal(projectItem('invalid-currency', { price: 10, currency_code: 'ZZZ' }).sellingTermsIssue, 'invalid')
  assert.equal(projectItem('invalid-choices', { price: 10, choice_groups: 'broken' }).sellingTermsIssue, 'invalid')
})

test('the Kitchen projection recognizes its Item kinds and retains recorded currency', () => {
  for (const item_kind of ['food', 'drink', 'merchandise']) {
    assert.equal(projectItem('item', { name: 'Item', item_kind }).item_kind, item_kind)
  }
  assert.equal(projectItem('item', { item_kind: 'other' }).item_kind, undefined)
  assert.equal(projectItem('item', { price: 10, currency_code: 'EUR' }, 'CHF').currency_code, 'EUR')
  assert.equal(projectItem('dish', { price: 10 }, 'CHF').currency_code, 'CHF')
})
