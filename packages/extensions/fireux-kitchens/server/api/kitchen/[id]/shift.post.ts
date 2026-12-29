// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/shift.post.ts
import { defineEventHandler, readBody } from 'h3'
import { saveShiftEntry } from '../../../../entities/Kitchen/records/Shift/server/update'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'kitchen', 'kitchens', 'edit')
  const input = await readBody(event)
  return scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    return saveShiftEntry(scope.reference, transaction, input)
  })
})
