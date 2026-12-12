// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/[menuId].get.ts
import { createError, getRouterParam, defineEventHandler } from 'h3'
import { requireKitchenWorkspace } from '../../../../../entities/Kitchen/server/require-read'
import { readManagedMenu } from '../../../../../entities/Menu/server/manage'

export default defineEventHandler(async (event) => {
  const { reference } = await requireKitchenWorkspace(event)
  const menuId = getRouterParam(event, 'menuId', { decode: true })
  if (!isFirestoreDocumentId(menuId)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Menu ID' })
  }
  return readManagedMenu(reference, menuId)
})
