// packages/core/fireux-core/app/utils/format-item-price.ts
export function formatItemPrice(price?: number, currency?: string) {
  if (price === undefined) return
  return currency && /^[A-Z]{3}$/i.test(currency)
    ? new Intl.NumberFormat('en-CH', { style: 'currency', currency, currencyDisplay: 'code' }).format(price)
    : String(price)
}
