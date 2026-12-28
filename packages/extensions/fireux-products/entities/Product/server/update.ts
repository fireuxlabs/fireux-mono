// packages/extensions/fireux-products/entities/Product/server/update.ts
import { createError } from 'h3'

// Publication and App ownership do not grant editing authority.
export function updateProduct(): never {
  throw createError({ statusCode: 403, statusMessage: 'Product update is not authorised.' })
}
