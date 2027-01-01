// packages/extensions/fireux-businesses/server/api/business/[id]/customers/[customerId].get.ts
import { createError, defineEventHandler, getRouterParam, setResponseHeaders } from 'h3'
import { customerParent } from '../../../../parent'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { readCustomerDetail } from '../../../../../entities/Customer/server/read'

export default defineEventHandler(async event => {
  setResponseHeaders(event, { 'Cache-Control': 'private, no-store', 'Cross-Origin-Resource-Policy': 'same-origin' })
  const { uid } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)
  const customerId = getRouterParam(event, 'customerId', { decode: true })
  if (!isFirestoreDocumentId(customerId)) throw createError({ statusCode: 404 })
  const { type, parent } = customerParent(event, db)

  return db.runTransaction(async transaction => {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === type && ref.id === parent.id)) throw createError({ statusCode: 404 })
    return readCustomerDetail(parent, transaction, customerId)
  }, { readOnly: true })
})
