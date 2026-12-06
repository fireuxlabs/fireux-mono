// packages/core/fireux-core/entities/Item/shared/item.ts
export type Item = {
  id: string
  name: string
  image: string
  description?: string
  price?: number
  item_kind?: string
}

export const isItemPrice = (value: unknown): value is number =>
  typeof value === 'number' &&
  Number.isFinite(value) &&
  value >= 0 &&
  Number.isSafeInteger(Math.round(value * 100)) &&
  Math.abs(value * 100 - Math.round(value * 100)) < 0.000001
