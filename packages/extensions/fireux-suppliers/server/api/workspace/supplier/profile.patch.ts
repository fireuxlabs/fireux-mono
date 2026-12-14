import { defineEventHandler, readBody } from 'h3'
import { updateSupplierProfile } from '../../../../entities/Supplier/server/identity/update'
export default defineEventHandler(async (event) =>
  updateSupplierProfile(event, await readBody(event))
)
