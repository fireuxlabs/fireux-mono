// packages/extensions/fireux-products/entities/Product/server/delete.ts
import { createError } from 'h3'

// Retiring a Product needs decisions on prices and historical orders.
export function deleteProduct(): never {
  throw createError({ statusCode: 403, statusMessage: 'Product delete is not authorised.' })
}
