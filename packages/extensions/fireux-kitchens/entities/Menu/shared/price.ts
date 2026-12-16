// packages/extensions/fireux-kitchens/entities/Menu/shared/price.ts
import { isItemPrice } from 'fireux-core/item'

export function parsePrice(text: string) {
  const value = text.trim().replace(',', '.')
  if (!value) return null
  const amount = Number(value)
  return /^(?:\d+\.?\d{0,2}|\.\d{1,2})$/.test(value) && isItemPrice(amount) ? amount : NaN
}
