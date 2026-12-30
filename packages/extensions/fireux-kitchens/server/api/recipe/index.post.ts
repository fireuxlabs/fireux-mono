// packages/extensions/fireux-kitchens/server/api/recipe/index.post.ts
import { createError, defineEventHandler } from 'h3'

export default defineEventHandler(() => {
  throw createError({ statusCode: 503 })
})
