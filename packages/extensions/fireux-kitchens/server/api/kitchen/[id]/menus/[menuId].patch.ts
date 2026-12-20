// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/[menuId].patch.ts
import { createError, getRouterParam, defineEventHandler, readBody } from 'h3'
import { requireKitchenWorkspace } from '../../../../../entities/Kitchen/server/read'
import { updateMenu } from '../../../../../entities/Menu/server/update'

export default defineEventHandler(async (event) => {
  const scope = await requireKitchenWorkspace(event)
  const menuId = getRouterParam(event, 'menuId', { decode: true })
  if (!isFirestoreDocumentId(menuId)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Menu ID' })
  }
  return updateMenu(scope, menuId, await readBody(event))
})
