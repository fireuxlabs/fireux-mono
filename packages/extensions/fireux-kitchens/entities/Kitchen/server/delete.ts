// packages/extensions/fireux-kitchens/entities/Kitchen/server/delete.ts
import { createError } from 'h3'

// An editor cannot retire the venue, its references, catalogue and published Menus.
export function deleteKitchen(): never {
  throw createError({ statusCode: 403, statusMessage: 'Kitchen delete is not authorised.' })
}
