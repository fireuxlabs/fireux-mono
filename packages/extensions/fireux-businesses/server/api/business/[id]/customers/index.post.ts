// packages/extensions/fireux-businesses/server/api/business/[id]/customers/index.post.ts
import { createError, defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { customerParent } from '../../../../parent'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { createCustomer } from '../../../../../entities/Customer/server/create'
import type { CustomerCreate } from '../../../../../entities/Customer/shared/customer.model'

export default defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const input = await readBody<CustomerCreate>(event)
  const db = useFirestoreServer(event)
  const { type, parent } = customerParent(event, db)

  const saved = await db.runTransaction(async transaction => {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === type && ref.id === parent.id)) throw createError({ statusCode: 404 })
    return createCustomer(parent, transaction, input)
  })
  setResponseStatus(event, 201)
  return saved
})
