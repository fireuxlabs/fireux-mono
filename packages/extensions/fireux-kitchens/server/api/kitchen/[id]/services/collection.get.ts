// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/services/collection.get.ts
import { defineEventHandler } from 'h3'
import { requireManagedKitchen } from '../../../../../entities/Kitchen/server/require-read'
import { readCollectionSetup } from '../../../../../entities/Kitchen/records/Service/server/collection'

export default defineEventHandler(async (event) => {
  const { reference } = await requireManagedKitchen(event)
  return readCollectionSetup(reference)
})
