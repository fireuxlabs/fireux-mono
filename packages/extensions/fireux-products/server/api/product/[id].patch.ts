// packages/extensions/fireux-products/server/api/product/[id].patch.ts
import { requireActiveApp } from 'fireux-core/server/app'
import { createError, defineEventHandler, getRouterParam, readBody } from 'h3'
import { updateProduct } from '../../../entities/Product/server/update'

export default defineEventHandler(async (event) => {
  await requireEntityAccess(event, 'product', 'author')
  const db = useFirestoreServer(event)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  const input = await readBody(event)
  return db.runTransaction(async transaction => {
    const app = await requireActiveApp(event, transaction)
    return updateProduct(db, transaction, app.id, id, input)
  })
})
