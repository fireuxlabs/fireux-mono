// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/[itemId].delete.ts
import { createError, defineEventHandler } from 'h3'

export default defineEventHandler(() => {
  throw createError({ statusCode: 503 })
})
