// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/services/collection.get.ts
import { defineEventHandler } from 'h3'
import { requireKitchenDevelopmentWrite } from '../../../../kitchen/development-write'
import { readCollectionSetup } from '../../../../kitchen/records/service/collection'

export default defineEventHandler(async (event) => {
  const { reference } = await requireKitchenDevelopmentWrite(event)
  return readCollectionSetup(reference)
})
