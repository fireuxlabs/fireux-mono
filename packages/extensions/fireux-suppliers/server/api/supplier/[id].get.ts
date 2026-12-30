// packages/extensions/fireux-suppliers/server/api/supplier/[id].get.ts
import { createError, defineEventHandler, getRouterParam } from 'h3'
import { readSupplierDetail } from '../../../entities/Supplier/server/read'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const { db } = useFirestoreRead(event)
  return readSupplierDetail(db, id)
})
