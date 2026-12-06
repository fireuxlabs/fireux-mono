// packages/extensions/fireux-kitchens/server/api/public-collection/[id]/orders.post.ts
import { createError, defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { isKitchenDevelopmentWriteTarget } from '../../../kitchen/development-write'
import { submitCollectionOrder } from '../../../kitchen/records/order/submit-collection'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  if (!isKitchenDevelopmentWriteTarget(event)) {
    throw createError({ statusCode: 404, statusMessage: 'Collection unavailable' })
  }
  const kitchenId = requireDocumentId(event, 'Invalid Kitchen ID')
  const receipt = await submitCollectionOrder(useFirestoreServer(event), kitchenId, await readBody(event))
  setResponseStatus(event, 201)
  return receipt
})
