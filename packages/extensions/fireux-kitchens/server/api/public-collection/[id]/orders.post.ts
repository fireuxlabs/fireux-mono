// packages/extensions/fireux-kitchens/server/api/public-collection/[id]/orders.post.ts
import { getRouterParam, createError, defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { hasMiseboxKitchenWorkspace } from '../../../kitchen/read-scope'
import { submitCollectionOrder } from '../../../kitchen/records/order/submit-collection'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  if (!hasMiseboxKitchenWorkspace(event)) {
    throw createError({ statusCode: 404, statusMessage: 'Collection unavailable' })
  }
  const kitchenId = getRouterParam(event, 'id', { decode: true })
  if (!kitchenId || kitchenId !== kitchenId.trim() || !isFirestoreDocumentId(kitchenId)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Kitchen ID' })
  }
  const receipt = await submitCollectionOrder(useFirestoreServer(event), kitchenId, await readBody(event))
  setResponseStatus(event, 201)
  return receipt
})
