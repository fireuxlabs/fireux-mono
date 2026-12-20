// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/[menuId].get.ts
import { createError, getRouterParam, defineEventHandler } from 'h3'
import { readKitchenDetail, requireKitchenWorkspace } from '../../../../../entities/Kitchen/server/read'
import { readMenuDetail } from '../../../../../entities/Menu/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireKitchenWorkspace(event)
  const { reference } = await readKitchenDetail(scope)
  const menuId = getRouterParam(event, 'menuId', { decode: true })
  if (!isFirestoreDocumentId(menuId)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Menu ID' })
  }
  return readMenuDetail(reference, menuId)
})
