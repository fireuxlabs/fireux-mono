// packages/extensions/fireux-kitchens/server/api/public-collection/[id]/menus/[menuId].get.ts
import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { isKitchenDevelopmentWriteTarget } from '../../../../kitchen/development-write'
import { readCollectionMenu } from '../../../../kitchen/records/order/collection-menu'

export default defineEventHandler((event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  if (!isKitchenDevelopmentWriteTarget(event)) {
    throw createError({ statusCode: 404, statusMessage: 'Collection unavailable' })
  }
  const kitchenId = requireDocumentId(event, 'Invalid Kitchen ID')
  const menuId = requireDocumentId(event, 'Invalid Menu ID', 'menuId')
  return readCollectionMenu(useFirestoreServer(event), kitchenId, menuId)
})
