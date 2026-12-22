// packages/extensions/fireux-kitchens/entities/Kitchen/shared/price.ts
export const isPrice = (value: unknown): value is number =>
  typeof value === 'number' &&
  Number.isFinite(value) &&
  value >= 0 &&
  Number.isSafeInteger(Math.round(value * 100)) &&
  Math.abs(value * 100 - Math.round(value * 100)) < 0.000001

export function parsePrice(text: string) {
  const value = text.trim().replace(',', '.')
  if (!value) return null
  const amount = Number(value)
  return /^(?:\d+\.?\d{0,2}|\.\d{1,2})$/.test(value) && isPrice(amount) ? amount : NaN
}
