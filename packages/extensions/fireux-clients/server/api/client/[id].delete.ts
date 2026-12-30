// packages/extensions/fireux-clients/server/api/client/[id].delete.ts
import { createError, defineEventHandler } from 'h3'

export default defineEventHandler(() => {
  throw createError({ statusCode: 503 })
})
