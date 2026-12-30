// packages/extensions/fireux-suppliers/server/api/supplier/index.get.ts
import { createError, defineEventHandler } from 'h3'
import type { SupplierRead } from '../../../entities/Supplier/shared/supplier.model'

// Supplier discovery requires a verified Business and Place.
export default defineEventHandler((): SupplierRead[] => {
  throw createError({ statusCode: 503 })
})
