// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/[menuId].patch.ts
import { createError, getRouterParam, defineEventHandler, readBody } from 'h3'
import { requireOwnedKitchen } from '../../../../kitchen/require-read'
import { changeManagedMenu } from '../../../../menu/manage'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireOwnedKitchen(event)
  const menuId = getRouterParam(event, 'menuId', { decode: true })
  if (!menuId || menuId !== menuId.trim() || !isFirestoreDocumentId(menuId)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Menu ID' })
  }
  return changeManagedMenu(reference, uid, menuId, await readBody(event))
})
