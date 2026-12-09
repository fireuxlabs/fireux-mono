import { defineEventHandler, setResponseHeader, getQuery } from 'h3'

import { readSupplierTeamMembers } from '../../../../../entities/Supplier/server/team/read.ts'

export default defineEventHandler((event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  return readSupplierTeamMembers(event, {
    supplierId: String(getQuery(event).supplierId || ''),
  })
})
