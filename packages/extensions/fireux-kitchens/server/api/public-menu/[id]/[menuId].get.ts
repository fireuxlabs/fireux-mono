// packages/extensions/fireux-kitchens/server/api/public-menu/[id]/[menuId].get.ts
import { getRouterParam, createError, defineEventHandler, setResponseHeader } from 'h3'
import { hasMiseboxKitchenWorkspace } from '../../../kitchen/read-scope'
import { readPublicMenu } from '../../../menu/public'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  if (!hasMiseboxKitchenWorkspace(event)) {
    throw createError({ statusCode: 404, statusMessage: 'Menu unavailable' })
  }
  const kitchen = getRouterParam(event, 'id', { decode: true })
  if (!kitchen || kitchen !== kitchen.trim() || !isFirestoreDocumentId(kitchen)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Kitchen ID' })
  }
  const menu = getRouterParam(event, 'menuId', { decode: true })
  if (!menu || menu !== menu.trim() || !isFirestoreDocumentId(menu)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Menu ID' })
  }
  return readPublicMenu(useFirestoreServer(event), kitchen, menu)
})
