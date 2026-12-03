// packages/extensions/fireux-kitchens/src/runtime/kitchen/utils/item-selling-terms.ts
import { isItemPrice, normalizeItemChoiceGroups, readItemChoiceGroups } from './item-choices'

const currencies = new Set(Intl.supportedValuesOf('currency'))

export function isItemCurrency(value: unknown): value is string {
  return typeof value === 'string' && currencies.has(value)
}

function requireItemCurrency(value: unknown) {
  if (typeof value !== 'string' || !/^[A-Z]{3}$/.test(value)) {
    throw new Error('Enter an ISO currency code such as CHF.')
  }
  return value
}

/** Validate the final authored terms before persisting them on the Item. */
export function normalizeItemSellingTerms(
  changes: Record<string, unknown>,
  existing: Record<string, unknown> = {}
) {
  const storedGroups = () => readItemChoiceGroups(existing)
  const choice_groups = Object.hasOwn(changes, 'choice_groups')
    ? normalizeItemChoiceGroups(changes.choice_groups)
    : normalizeItemChoiceGroups(storedGroups())
  const hasFullPrice = choice_groups.some((group) => group.pricing === 'full')
  if (hasFullPrice && changes.price != null)
    throw new Error('Set full prices on the choices only.')
  const rawPrice = hasFullPrice
    ? undefined
    : Object.hasOwn(changes, 'price')
      ? (changes.price ?? undefined)
      : storedGroups().some((group) => group.pricing === 'full')
        ? undefined
        : existing.price
  const price = isItemPrice(rawPrice) ? rawPrice : undefined
  if (rawPrice !== undefined && price === undefined)
    throw new Error(
      'Price must be a non-negative amount with at most two decimals.'
    )
  if (choice_groups.length && !hasFullPrice && price === undefined)
    throw new Error('Set a base price before adding extras.')
  const priced = price !== undefined || hasFullPrice
  const currency = Object.hasOwn(changes, 'currency_code')
    ? changes.currency_code
    : existing.currency_code
  return {
    ...(price !== undefined ? { price } : {}),
    ...(priced ? { currency_code: requireItemCurrency(currency) } : {}),
    choice_groups,
  }
}
