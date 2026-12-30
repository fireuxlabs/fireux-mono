// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/[menuId]/actions.post.ts
import { createError, defineEventHandler } from 'h3'

export default defineEventHandler(() => {
  throw createError({ statusCode: 503 })
})
