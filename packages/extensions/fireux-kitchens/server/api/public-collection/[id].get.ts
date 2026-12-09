// packages/extensions/fireux-kitchens/server/api/public-collection/[id].get.ts
import { getRouterParam, createError, defineEventHandler, setResponseHeader } from 'h3'
import { hasMiseboxKitchenWorkspace } from '../../../entities/Kitchen/server/read-scope'
import { readPublicCollection } from '../../../entities/Kitchen/records/Service/server/collection'

export default defineEventHandler((event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  if (!hasMiseboxKitchenWorkspace(event)) {
    throw createError({ statusCode: 404, statusMessage: 'Collection unavailable' })
  }
  const kitchenId = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(kitchenId)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Kitchen ID' })
  }
  return readPublicCollection(useFirestoreServer(event), kitchenId)
})
