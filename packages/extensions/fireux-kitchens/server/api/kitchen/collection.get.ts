// packages/extensions/fireux-kitchens/server/api/kitchen/collection.get.ts
import { defineEventHandler } from 'h3'
import { readKitchenCollection } from '../../kitchen/read'
import { requireKitchenAccount } from '../../kitchen/require-read'
import { getDesignatedKitchenId } from '../../kitchen/read-scope'

export default defineEventHandler(async (event) => {
  const { db, access } = await requireKitchenAccount(event)
  return readKitchenCollection(db, access, getDesignatedKitchenId(event))
})
