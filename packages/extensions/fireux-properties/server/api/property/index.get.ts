// packages/extensions/fireux-properties/server/api/property/index.get.ts
import { defineEventHandler } from 'h3'
import { readPropertyCollection } from '../../../entities/Property/server/read'

export default defineEventHandler(async (event) => {
  const access = await requireEntityAccess(event, 'property', 'list')
  return readPropertyCollection(useFirestoreServer(event), await access.ids())
})
