// packages/extensions/fireux-businesses/server/api/business/[id]/customers/[customerId].patch.ts
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader } from 'h3'
import { customerParent } from '../../../../parent'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { updateCustomer } from '../../../../../entities/Customer/server/update'
import type { CustomerUpdate } from '../../../../../entities/Customer/shared/customer.model'

export default defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const customerId = getRouterParam(event, 'customerId', { decode: true })
  if (!isFirestoreDocumentId(customerId)) throw createError({ statusCode: 404 })
  const input = await readBody<CustomerUpdate>(event)
  const db = useFirestoreServer(event)
  const { type, parent } = customerParent(event, db)

  return db.runTransaction(async transaction => {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === type && ref.id === parent.id)) throw createError({ statusCode: 404 })
    return updateCustomer(parent, transaction, customerId, input)
  })
})
