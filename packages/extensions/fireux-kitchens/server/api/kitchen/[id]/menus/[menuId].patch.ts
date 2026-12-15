// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/[menuId].patch.ts
import { createError, getRouterParam, defineEventHandler, readBody } from 'h3'
import { hasMiseboxKitchenWorkspace } from '../../../../../entities/Kitchen/server/read-scope'
import { requireKitchenTarget } from '../../../../../entities/Kitchen/server/require-read'
import { updateMenu } from '../../../../../entities/Menu/server/update'

export default defineEventHandler(async (event) => {
  if (!hasMiseboxKitchenWorkspace(event)) {
    throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  }
  const { reference, uid, signInProvider } = await requireKitchenTarget(event)
  const menuId = getRouterParam(event, 'menuId', { decode: true })
  if (!isFirestoreDocumentId(menuId)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Menu ID' })
  }
  return updateMenu(reference, uid, menuId, await readBody(event), signInProvider)
})
