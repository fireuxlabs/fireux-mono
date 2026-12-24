// packages/extensions/fireux-kitchens/server/api/public-menu/[id]/[menuId].get.ts
import { getRouterParam, createError, defineEventHandler } from 'h3'
import { readPublicMenu, requireMenuHost } from '../../../../entities/Menu/server/public'

export default defineEventHandler(async (event) => {
  requireMenuHost(event)
  const kitchen = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(kitchen)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Kitchen ID' })
  }
  const menu = getRouterParam(event, 'menuId', { decode: true })
  if (!isFirestoreDocumentId(menu)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Menu ID' })
  }
  return readPublicMenu(event, kitchen, menu)
})
