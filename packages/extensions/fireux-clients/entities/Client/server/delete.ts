// packages/extensions/fireux-clients/entities/Client/server/delete.ts
import { createError } from 'h3'

// A Client reference grants no authority over dependent records or other participants.
export function deleteClient(): never {
  throw createError({ statusCode: 403, statusMessage: 'Client delete is not authorised.' })
}
