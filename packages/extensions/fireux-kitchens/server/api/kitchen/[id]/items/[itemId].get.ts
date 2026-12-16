// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/[itemId].get.ts
import { getRouterParam, createError, defineEventHandler } from 'h3'
import { readItemMenus } from '../../../../../entities/Menu/server/read'
import { readItemDetail } from '../../../../../entities/Kitchen/records/Item/server/read'
import { hasMiseboxKitchenWorkspace } from '../../../../../entities/Kitchen/server/read-scope'
import { requireKitchenRead } from '../../../../../entities/Kitchen/server/require-read'

export default defineEventHandler(async (event) => {
  if (!hasMiseboxKitchenWorkspace(event)) {
    throw createError({ statusCode: 503, statusMessage: 'Kitchen Items are unavailable for this App' })
  }
  const { reference } = await requireKitchenRead(event)
  const id = getRouterParam(event, 'itemId', { decode: true })
  if (!isFirestoreDocumentId(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Item ID' })
  }
  const detail = await readItemDetail(reference, id)
  if (!detail) throw createError({ statusCode: 404, statusMessage: 'Item not found' })
  return { ...detail, appearsOn: await readItemMenus(reference, detail) }
})
