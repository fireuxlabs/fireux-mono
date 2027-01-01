// packages/extensions/fireux-suppliers/server/api/supplier/index.post.ts
import { createError, defineEventHandler, getQuery, readBody, sendNoContent, setResponseHeader, setResponseStatus } from 'h3'
import { prepareEntityAttachment } from 'fireux-core/server/app-user/create'
import { createSupplier } from '../../../entities/Supplier/server/create'
import type { SupplierCreate } from '../../../entities/Supplier/shared/supplier.model'

export default defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const { intent } = getQuery(event)
  if (intent !== undefined) throw createError({ statusCode: 400 })
  const input = await readBody<SupplierCreate>(event)
  const db = useFirestoreServer(event)
  const saved = await db.runTransaction(async transaction => {
    const { initial: attach } = await prepareEntityAttachment(event, uid, 'supplier', transaction)
    if (!attach) return
    const supplier = createSupplier(db, transaction, input)
    attach(supplier.id)
    return supplier
  })
  if (!saved) return sendNoContent(event)
  setResponseStatus(event, 201)
  return saved
})
