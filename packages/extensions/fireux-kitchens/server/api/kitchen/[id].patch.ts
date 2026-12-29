// packages/extensions/fireux-kitchens/server/api/kitchen/[id].patch.ts
import { defineEventHandler, readBody } from 'h3'
import { updateKitchen } from '../../../entities/Kitchen/server/update'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'kitchen', 'kitchens', 'edit')
  const input = await readBody(event)
  return scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    return updateKitchen(scope.reference, transaction, input, scope.signInProvider)
  })
})
