// packages/extensions/fireux-kitchens/server/api/kitchen/index.get.ts
import { defineEventHandler } from 'h3'
import { readKitchenCollection } from '../../../entities/Kitchen/server/read'

export default defineEventHandler(async (event) => {
  const access = await requireEntityAccess(event, 'kitchen', 'list')
  return readKitchenCollection(useFirestoreServer(event), await access.ids())
})
