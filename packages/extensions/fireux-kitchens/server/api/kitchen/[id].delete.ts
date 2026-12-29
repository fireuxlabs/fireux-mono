// packages/extensions/fireux-kitchens/server/api/kitchen/[id].delete.ts
import { defineEventHandler, sendNoContent } from 'h3'
import { deleteKitchen } from '../../../entities/Kitchen/server/delete'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'kitchen', 'kitchens', 'delete')
  await scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    await deleteKitchen(scope.reference, transaction)
  })
  return sendNoContent(event)
})
