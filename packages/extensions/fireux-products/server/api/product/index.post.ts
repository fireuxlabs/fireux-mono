// packages/extensions/fireux-products/server/api/product/index.post.ts
import { defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { createProduct, requireProductManager } from '../../../entities/Product/server/create'
import type { ProductCreate } from '../../../entities/Product/shared/product.model'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const input = await readBody<ProductCreate>(event)
  const db = useFirestoreServer(event)

  const saved = await db.runTransaction(async transaction => {
    const appId = await requireProductManager(event, uid, transaction)
    return createProduct(db, transaction, appId, input)
  })
  setResponseStatus(event, 201)
  return saved
})
