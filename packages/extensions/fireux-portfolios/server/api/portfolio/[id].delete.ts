// packages/extensions/fireux-portfolios/server/api/portfolio/[id].delete.ts
import { createError, defineEventHandler } from 'h3'

export default defineEventHandler(() => {
  throw createError({ statusCode: 503 })
})
