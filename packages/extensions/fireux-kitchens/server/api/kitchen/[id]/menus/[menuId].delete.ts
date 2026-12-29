// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/[menuId].delete.ts
import { createError, defineEventHandler, getRouterParam, sendNoContent } from 'h3'
import { deleteMenu } from '../../../../../entities/Menu/server/delete'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'kitchen', 'kitchens', 'delete')
  const id = getRouterParam(event, 'menuId', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  await scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    return deleteMenu(scope.reference, transaction, id)
  })
  return sendNoContent(event)
})
