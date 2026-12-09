// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/[menuId].patch.ts
import { createError, getRouterParam, defineEventHandler, readBody } from 'h3'
import { requireManagedKitchen } from '../../../../../entities/Kitchen/server/require-read'
import { changeManagedMenu } from '../../../../../entities/Menu/server/manage'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireManagedKitchen(event)
  const menuId = getRouterParam(event, 'menuId', { decode: true })
  if (!isFirestoreDocumentId(menuId)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Menu ID' })
  }
  return changeManagedMenu(reference, uid, menuId, await readBody(event))
})
