// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/[menuId].get.ts
import { createError, defineEventHandler } from 'h3'
import type { MenuRead } from '../../../../../entities/Menu/shared/menu.model'

// Private admission is parked. Never fall back to an unrestricted read.
export default defineEventHandler((): MenuRead => {
  throw createError({ statusCode: 503 })
})
