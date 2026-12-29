// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/[itemId].patch.ts
import { createError, getRouterParam, defineEventHandler, readBody } from 'h3'
import { updateItem } from '../../../../../entities/Item/server/update'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'kitchen', 'kitchens', 'edit')
  const id = getRouterParam(event, 'itemId', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  const input = await readBody(event)
  return scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    return updateItem(scope.reference, transaction, id, input)
  })
})
