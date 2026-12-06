// packages/extensions/fireux-kitchens/server/api/public-collection/[id].get.ts
import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { isKitchenDevelopmentWriteTarget } from '../../kitchen/development-write'
import { readPublicCollection } from '../../kitchen/records/service/collection'

export default defineEventHandler((event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  if (!isKitchenDevelopmentWriteTarget(event)) {
    throw createError({ statusCode: 404, statusMessage: 'Collection unavailable' })
  }
  return readPublicCollection(useFirestoreServer(event), requireDocumentId(event, 'Invalid Kitchen ID'))
})
