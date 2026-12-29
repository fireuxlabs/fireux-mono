// packages/extensions/fireux-products/server/api/product/[id].delete.ts
import { requireActiveApp } from 'fireux-core/server/app'
import { createError, defineEventHandler, getRouterParam, sendNoContent } from 'h3'
import { deleteProduct } from '../../../entities/Product/server/delete'

export default defineEventHandler(async (event) => {
  await requireEntityAccess(event, 'product', 'author')
  const db = useFirestoreServer(event)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  await db.runTransaction(async transaction => {
    const app = await requireActiveApp(event, transaction)
    return deleteProduct(db, transaction, app.id, id)
  })
  return sendNoContent(event)
})
