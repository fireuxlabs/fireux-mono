// packages/extensions/fireux-kitchens/entities/Menu/server/delete.ts
import { createError } from 'h3'

// Publication withdrawal does not authorise deletion of the Menu or its links.
export function deleteMenu(): never {
  throw createError({ statusCode: 403, statusMessage: 'Menu delete is not authorised.' })
}
