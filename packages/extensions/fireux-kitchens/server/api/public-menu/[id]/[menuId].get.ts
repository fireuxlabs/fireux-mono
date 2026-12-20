// packages/extensions/fireux-kitchens/server/api/public-menu/[id]/[menuId].get.ts
import { getRouterParam, createError, defineEventHandler, setResponseHeader } from 'h3'
import { hasKitchenScope, kitchenWorkspace } from '../../../../entities/Kitchen/server/read'
import { readPublicMenu } from '../../../../entities/Menu/server/public'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  if (useRuntimeConfig(event).public.fireux?.appId !== kitchenWorkspace.appId || !hasKitchenScope(event)) {
    throw createError({ statusCode: 404, statusMessage: 'Menu unavailable' })
  }
  const kitchen = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(kitchen)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Kitchen ID' })
  }
  const menu = getRouterParam(event, 'menuId', { decode: true })
  if (!isFirestoreDocumentId(menu)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Menu ID' })
  }
  return readPublicMenu(useFirestoreServer(event), kitchen, menu)
})
