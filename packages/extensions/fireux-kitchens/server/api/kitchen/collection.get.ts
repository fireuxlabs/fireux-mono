// packages/extensions/fireux-kitchens/server/api/kitchen/collection.get.ts
import { defineEventHandler } from 'h3'
import { projectKitchen, readKitchenCollection } from '../../../entities/Kitchen/server/read'
import { requireKitchenAccount } from '../../../entities/Kitchen/server/require-read'
import { getDesignatedKitchenId } from '../../../entities/Kitchen/server/read-scope'

export default defineEventHandler(async (event) => {
  const { db, uid } = await requireKitchenAccount(event)
  const snapshots = await readKitchenCollection(db, uid, getDesignatedKitchenId(event))
  return snapshots.flatMap((snapshot) => {
    const kitchen = projectKitchen(snapshot)
    return kitchen ? [kitchen] : []
  })
})
