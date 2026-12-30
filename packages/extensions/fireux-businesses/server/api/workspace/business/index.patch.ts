// packages/extensions/fireux-businesses/server/api/workspace/business/index.patch.ts
import { createError, defineEventHandler } from 'h3'

export default defineEventHandler(() => {
  throw createError({ statusCode: 503 })
})
