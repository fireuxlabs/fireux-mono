// packages/extensions/fireux-properties/server/api/property/[id].get.ts
import { defineEventHandler } from 'h3'
import { readPropertyDetail, requirePropertyWorkspace } from '../../../entities/Property/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requirePropertyWorkspace(event)
  const { property } = await readPropertyDetail(scope)
  return property
})
