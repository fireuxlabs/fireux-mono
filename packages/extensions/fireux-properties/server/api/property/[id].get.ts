// packages/extensions/fireux-properties/server/api/property/[id].get.ts
import { defineEventHandler } from 'h3'
import { readPropertyDetail } from '../../../entities/Property/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'property', 'properties', 'read')
  await scope.check()
  const { property } = await readPropertyDetail(scope.reference)
  return property
})
