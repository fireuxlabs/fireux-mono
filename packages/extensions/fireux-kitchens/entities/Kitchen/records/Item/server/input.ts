// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/server/input.ts
import { isCurrency } from 'fireux-core/currency'
import { isItemPrice } from 'fireux-core/item'
import { createError } from 'h3'
import { isKitchenItemKind } from '../shared/item.model'

export function readItemInput(input: unknown) {
  if (!input || typeof input !== 'object' || Array.isArray(input) ||
    Object.keys(input).some(key => !['name', 'description', 'item_kind', 'available', 'price', 'currency_code'].includes(key))) {
    throw createError({ statusCode: 400, statusMessage: 'Unsupported Item fields.' })
  }
  if (!Object.keys(input).length) throw createError({ statusCode: 400, statusMessage: 'Provide an Item change.' })
  const fields = input as Record<string, unknown>
  const { name, description, item_kind } = fields
  const available = fields.available
  if (available !== undefined && typeof available !== 'boolean') {
    throw createError({ statusCode: 400, statusMessage: 'Choose whether the Item is available.' })
  }
  if (name !== undefined && (typeof name !== 'string' || !name.trim())) {
    throw createError({ statusCode: 400, statusMessage: 'Enter an Item name.' })
  }
  if (description !== undefined && typeof description !== 'string') {
    throw createError({ statusCode: 400, statusMessage: 'Enter a description as text.' })
  }
  if (item_kind != null && !isKitchenItemKind(item_kind)) {
    throw createError({ statusCode: 400, statusMessage: 'Choose food, drink or merchandise.' })
  }
  return {
    identity: {
      ...(name !== undefined && { name: name.trim() }),
      ...(description !== undefined && { description: description.trim() }),
    },
    kind: item_kind,
    available,
    priceTerms: readPriceTerms(fields),
  }
}

function readPriceTerms(fields: Record<string, unknown>) {
  const hasPrice = Object.hasOwn(fields, 'price')
  const hasCurrency = Object.hasOwn(fields, 'currency_code')
  if (!hasPrice && !hasCurrency) return
  if (!hasPrice || !hasCurrency) {
    throw createError({ statusCode: 400, statusMessage: 'Provide both price and currency.' })
  }

  const { price, currency_code } = fields
  if (price === null && currency_code === null) return {}
  if (!isItemPrice(price)) {
    throw createError({ statusCode: 400, statusMessage: 'Price must be a non-negative amount with at most two decimals.' })
  }
  if (!isCurrency(currency_code)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a supported currency code such as CHF.' })
  }
  return { price, currency_code }
}
