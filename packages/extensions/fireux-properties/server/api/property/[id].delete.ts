// packages/extensions/fireux-properties/server/api/property/[id].delete.ts
import { defineEventHandler, sendNoContent } from 'h3'
import { deleteProperty } from '../../../entities/Property/server/delete'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'property', 'properties', 'delete')
  await scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    await deleteProperty(scope.reference, transaction)
  })
  return sendNoContent(event)
})
