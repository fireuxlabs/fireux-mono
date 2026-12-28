// packages/extensions/fireux-properties/entities/Property/server/delete.ts
import { createError } from 'h3'

// Removing a Property requires a policy for its references and reservations.
export function deleteProperty(): never {
  throw createError({ statusCode: 403, statusMessage: 'Property delete is not authorised.' })
}
