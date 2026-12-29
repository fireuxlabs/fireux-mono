// packages/extensions/fireux-properties/server/api/property/[id].patch.ts
import { defineEventHandler, readBody } from 'h3'
import { updateProperty } from '../../../entities/Property/server/update'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'property', 'properties', 'edit')
  const input = await readBody(event)
  return scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    return updateProperty(scope.reference, transaction, input)
  })
})
