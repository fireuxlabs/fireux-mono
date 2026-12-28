// packages/extensions/fireux-kitchens/entities/Item/server/delete.ts
import { createError } from 'h3'

// Menu offerings can reference this Item. No removal policy is established.
export function deleteItem(): never {
  throw createError({ statusCode: 403, statusMessage: 'Item delete is not authorised.' })
}
