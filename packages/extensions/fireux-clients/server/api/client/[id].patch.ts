// packages/extensions/fireux-clients/server/api/client/[id].patch.ts
import { defineEventHandler, readBody } from 'h3'
import { updateClient } from '../../../entities/Client/server/update'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'client', 'clients', 'edit')
  const input = await readBody(event)
  return scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    return updateClient(scope.reference, transaction, input)
  })
})
