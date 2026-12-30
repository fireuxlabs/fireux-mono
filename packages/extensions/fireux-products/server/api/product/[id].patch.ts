// packages/extensions/fireux-products/server/api/product/[id].patch.ts
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader } from 'h3'
import { requireProductManager } from '../../../entities/Product/server/create'
import { updateProduct } from '../../../entities/Product/server/update'
import type { ProductUpdate } from '../../../entities/Product/shared/product.model'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const input = await readBody<ProductUpdate>(event)
  const db = useFirestoreServer(event)

  return db.runTransaction(async transaction => {
    const appId = await requireProductManager(event, uid, transaction)
    return updateProduct(db, transaction, appId, id, input)
  })
})
