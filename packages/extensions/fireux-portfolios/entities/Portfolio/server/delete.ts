// packages/extensions/fireux-portfolios/entities/Portfolio/server/delete.ts
import { createError } from 'h3'

// Deletion needs authority over the Portfolio and a retention decision for holdings.
export function deletePortfolio(): never {
  throw createError({ statusCode: 403, statusMessage: 'Portfolio delete is not authorised.' })
}
