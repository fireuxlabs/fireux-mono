// packages/core/fireux-core/shared/utils/format-price.ts
import { isCurrency } from './is-currency'

export function formatPrice(price?: number, currency?: string, locale?: Intl.LocalesArgument) {
  if (price === undefined) return

  const code = currency?.toUpperCase()
  return isCurrency(code)
    ? new Intl.NumberFormat(locale, { style: 'currency', currency: code, currencyDisplay: 'code' }).format(price)
    : String(price)
}
