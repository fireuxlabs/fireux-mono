// packages/extensions/fireux-suppliers/server/api/supplier/[id].patch.ts
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { updateSupplier } from '../../../entities/Supplier/server/update'
import type { SupplierUpdate } from '../../../entities/Supplier/shared/supplier.model'

export default defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const input = await readBody<SupplierUpdate>(event)
  const db = useFirestoreServer(event)

  return db.runTransaction(async transaction => {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === 'supplier' && ref.id === id)) throw createError({ statusCode: 404 })
    return updateSupplier(db, transaction, id, input)
  })
})
