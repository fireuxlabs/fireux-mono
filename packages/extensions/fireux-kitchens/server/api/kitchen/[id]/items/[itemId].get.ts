// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/[itemId].get.ts
import { getRouterParam, createError, defineEventHandler } from 'h3'
import { readItemMenus } from '../../../../../entities/Menu/server/read'
import { readItemDetail } from '../../../../../entities/Item/server/read'
import { readKitchenDetail } from '../../../../../entities/Kitchen/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'kitchen', 'kitchens', 'read')
  await scope.check()
  const { reference } = await readKitchenDetail(scope.reference)
  const id = getRouterParam(event, 'itemId', { decode: true })
  if (!isFirestoreDocumentId(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Item ID' })
  }
  const detail = await readItemDetail(reference, id)
  if (!detail) throw createError({ statusCode: 404, statusMessage: 'Item not found' })
  return { ...detail, appearsOn: await readItemMenus(reference, id) }
})
