// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/[itemId].get.ts
import { createError, defineEventHandler } from 'h3'
import type { ItemRead } from '../../../../../entities/Item/shared/item.model'

// Private admission is parked. Never fall back to an unrestricted read.
export default defineEventHandler((): ItemRead => {
  throw createError({ statusCode: 503 })
})
