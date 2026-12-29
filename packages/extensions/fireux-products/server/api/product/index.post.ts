// packages/extensions/fireux-products/server/api/product/index.post.ts
import { requireActiveApp } from 'fireux-core/server/app'
import { defineEventHandler, readBody, setResponseStatus } from 'h3'
import { createProduct } from '../../../entities/Product/server/create'

export default defineEventHandler(async (event) => {
  await requireEntityAccess(event, 'product', 'author')
  const db = useFirestoreServer(event)
  const input = await readBody(event)
  const saved = await db.runTransaction(async transaction => {
    const app = await requireActiveApp(event, transaction)
    return createProduct(db, transaction, app.id, input)
  })
  setResponseStatus(event, 201)
  return saved
})
