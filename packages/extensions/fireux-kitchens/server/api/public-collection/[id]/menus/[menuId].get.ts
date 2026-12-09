// packages/extensions/fireux-kitchens/server/api/public-collection/[id]/menus/[menuId].get.ts
import { getRouterParam, createError, defineEventHandler, setResponseHeader } from 'h3'
import { hasMiseboxKitchenWorkspace } from '../../../../../entities/Kitchen/server/read-scope'
import { readCollectionMenu } from '../../../../../entities/Kitchen/records/Order/server/collection-menu'

export default defineEventHandler((event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  if (!hasMiseboxKitchenWorkspace(event)) {
    throw createError({ statusCode: 404, statusMessage: 'Collection unavailable' })
  }
  const kitchenId = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(kitchenId)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Kitchen ID' })
  }
  const menuId = getRouterParam(event, 'menuId', { decode: true })
  if (!isFirestoreDocumentId(menuId)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Menu ID' })
  }
  return readCollectionMenu(useFirestoreServer(event), kitchenId, menuId)
})
