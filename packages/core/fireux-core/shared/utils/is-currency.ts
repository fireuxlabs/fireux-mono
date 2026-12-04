// packages/core/fireux-core/shared/utils/is-currency.ts
const currencies = new Set(Intl.supportedValuesOf('currency'))

export function isCurrency(value: unknown): value is string {
  return typeof value === 'string' && currencies.has(value)
}
