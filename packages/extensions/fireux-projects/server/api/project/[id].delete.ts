// packages/extensions/fireux-projects/server/api/project/[id].delete.ts
import { createError, defineEventHandler } from 'h3'

export default defineEventHandler(() => {
  throw createError({ statusCode: 503 })
})
