// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/services/collection.put.ts
import { defineEventHandler, readBody } from 'h3'
import { requireKitchenDevelopmentWrite } from '../../../../kitchen/development-write'
import { saveCollectionSetup } from '../../../../kitchen/records/service/collection'

export default defineEventHandler(async (event) => {
  const { reference, uid } = await requireKitchenDevelopmentWrite(event)
  return saveCollectionSetup(reference, uid, await readBody(event))
})
