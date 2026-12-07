// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/[menuId].get.ts
import { createError, getRouterParam, defineEventHandler } from 'h3'
import { requireOwnedKitchen } from '../../../../kitchen/require-read'
import { readManagedMenu } from '../../../../menu/manage'

export default defineEventHandler(async (event) => {
  const { reference } = await requireOwnedKitchen(event)
  const menuId = getRouterParam(event, 'menuId', { decode: true })
  if (!menuId || menuId !== menuId.trim() || !isFirestoreDocumentId(menuId)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Menu ID' })
  }
  return readManagedMenu(reference, menuId)
})
