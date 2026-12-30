// packages/extensions/fireux-projects/server/api/project/index.post.ts
import { createError, defineEventHandler } from 'h3'

export default defineEventHandler(() => {
  throw createError({ statusCode: 503 })
})
