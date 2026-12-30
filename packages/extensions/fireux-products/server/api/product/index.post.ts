// packages/extensions/fireux-products/server/api/product/index.post.ts
import { createError, defineEventHandler } from 'h3'

export default defineEventHandler(() => {
  throw createError({ statusCode: 503 })
})
