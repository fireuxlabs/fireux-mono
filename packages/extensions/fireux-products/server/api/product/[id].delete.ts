// packages/extensions/fireux-products/server/api/product/[id].delete.ts
import { createError, defineEventHandler } from 'h3'

export default defineEventHandler(() => {
  throw createError({ statusCode: 503 })
})
