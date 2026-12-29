// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/[menuId].patch.ts
import { createError, getRouterParam, defineEventHandler, readBody } from 'h3'
import { updateMenu } from '../../../../../entities/Menu/server/update'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'kitchen', 'kitchens', 'edit')
  const id = getRouterParam(event, 'menuId', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  const input = await readBody(event)
  return scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    return updateMenu(scope.reference, transaction, id, input, scope.signInProvider)
  })
})
