// packages/extensions/fireux-products/entities/Product/server/create.ts
import { createError } from 'h3'

// A public catalogue supplies no trusted creator or source App binding.
export function createProduct(): never {
  throw createError({ statusCode: 403, statusMessage: 'Product create is not authorised.' })
}
