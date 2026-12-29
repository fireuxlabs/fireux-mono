// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/[itemId].delete.ts
import { createError, defineEventHandler, getRouterParam, sendNoContent } from 'h3'
import { deleteItem } from '../../../../../entities/Item/server/delete'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'kitchen', 'kitchens', 'delete')
  const id = getRouterParam(event, 'itemId', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  await scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    return deleteItem(scope.reference, transaction, id)
  })
  return sendNoContent(event)
})
