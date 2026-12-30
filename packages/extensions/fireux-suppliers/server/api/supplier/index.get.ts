// packages/extensions/fireux-suppliers/server/api/supplier/index.get.ts
import { defineEventHandler } from 'h3'
import { readSupplierCollection } from '../../../entities/Supplier/server/read'

export default defineEventHandler((event) => {
  const { db } = useFirestoreRead(event)
  return readSupplierCollection(db)
})
