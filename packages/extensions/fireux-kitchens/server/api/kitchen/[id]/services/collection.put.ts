// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/services/collection.put.ts
import { defineEventHandler, readBody } from 'h3'
import { requireManagedKitchen } from '../../../../../entities/Kitchen/server/require-read'
import { saveCollectionSetup } from '../../../../../entities/Kitchen/records/Service/server/collection'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireManagedKitchen(event)
  return saveCollectionSetup(reference, uid, await readBody(event))
})
