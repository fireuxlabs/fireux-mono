// packages/extensions/fireux-kitchens/server/api/public-menu/[id]/[menuId].get.ts
import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { isKitchenDevelopmentWriteTarget } from '../../../kitchen/development-write'
import { readPublicMenu } from '../../../menu/public'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  if (!isKitchenDevelopmentWriteTarget(event)) {
    throw createError({ statusCode: 404, statusMessage: 'Menu unavailable' })
  }
  const kitchen = requireDocumentId(event, 'Invalid Kitchen ID')
  const menu = requireDocumentId(event, 'Invalid Menu ID', 'menuId')
  return readPublicMenu(useFirestoreServer(event), kitchen, menu)
})
