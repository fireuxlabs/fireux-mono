// packages/extensions/fireux-businesses/server/api/business/[id]/customers/[customerId].delete.ts
import { createError, defineEventHandler, getRouterParam, sendNoContent, setResponseHeader } from 'h3'
import { customerParent } from '../../../../parent'
import { prepareEntityDetachment } from 'fireux-core/server/app-user/delete'
import { deleteCustomer } from '../../../../../entities/Customer/server/delete'

export default defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const customerId = getRouterParam(event, 'customerId', { decode: true })
  if (!isFirestoreDocumentId(customerId)) throw createError({ statusCode: 404 })
  const db = useFirestoreServer(event)
  const { type, parent } = customerParent(event, db)

  await db.runTransaction(async transaction => {
    // Check sole participation only. The parent stays attached.
    await prepareEntityDetachment(event, uid, type, parent.id, transaction)
    await deleteCustomer(parent, transaction, customerId)
  })
  return sendNoContent(event)
})
