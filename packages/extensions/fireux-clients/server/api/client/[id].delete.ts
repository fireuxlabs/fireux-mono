// packages/extensions/fireux-clients/server/api/client/[id].delete.ts
import { defineEventHandler, sendNoContent } from 'h3'
import { deleteClient } from '../../../entities/Client/server/delete'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'client', 'clients', 'delete')
  await scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    await deleteClient(scope.reference, transaction)
  })
  return sendNoContent(event)
})
