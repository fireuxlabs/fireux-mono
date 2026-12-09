// packages/extensions/fireux-kitchens/server/api/kitchen/collection.get.ts
import { defineEventHandler } from 'h3'
import { readKitchenCollection } from '../../../entities/Kitchen/server/read'
import { requireKitchenAccount } from '../../../entities/Kitchen/server/require-read'
import { getDesignatedKitchenId } from '../../../entities/Kitchen/server/read-scope'

export default defineEventHandler(async (event) => {
  const { db, access } = await requireKitchenAccount(event)
  return readKitchenCollection(db, access, getDesignatedKitchenId(event))
})
