// packages/extensions/fireux-properties/server/api/property/[id].delete.ts
import { createError, defineEventHandler } from 'h3'

export default defineEventHandler(() => {
  throw createError({ statusCode: 503 })
})
