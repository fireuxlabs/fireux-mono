// packages/extensions/fireux-kitchens/entities/Kitchen/records/Order/server/collection-input.ts
import { isCurrency } from 'fireux-core/currency'
import { isItemPrice } from 'fireux-core/item'
import { createError } from 'h3'

function bad(statusMessage: string): never {
  throw createError({ statusCode: 400, statusMessage })
}

export function readCollectionOrderInput(input: unknown) {
  const { requestId, menuId, currency, customer, lines } = (input ?? {}) as Record<string, unknown>
  if (typeof requestId !== 'string' || !/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.test(requestId) ||
    typeof menuId !== 'string' || !isFirestoreDocumentId(menuId) || !isCurrency(currency)) {
    bad('Choose a Menu with an available currency.')
  }
  const { name, phone } = (customer ?? {}) as Record<string, unknown>
  if (typeof name !== 'string' || !name.trim() || name.trim().length > 80) bad('Enter your name.')
  if (typeof phone !== 'string' || phone.length > 32 || !/^\+?[\d ().-]+$/.test(phone.trim()) ||
    !/^\d{6,20}$/.test(phone.replace(/\D/g, ''))) bad('Enter a contact phone number.')
  if (!Array.isArray(lines) || !lines.length || lines.length > 25) bad('Choose between 1 and 25 distinct Items.')

  const items = lines.map((line: unknown) => {
    const { itemId, quantity, price } = (line ?? {}) as Record<string, unknown>
    if (typeof itemId !== 'string' || !isFirestoreDocumentId(itemId) || typeof quantity !== 'number' ||
      !Number.isInteger(quantity) || quantity < 1 || quantity > 99 || !isItemPrice(price)) {
      bad('Choose valid Items and quantities between 1 and 99.')
    }
    return { itemId, quantity, price }
  })
  if (new Set(items.map(item => item.itemId)).size !== items.length) bad('Choose each Item once.')
  return { requestId: requestId.toLowerCase(), menuId, currency, customer: { name: name.trim(), phone: phone.trim() }, items }
}
