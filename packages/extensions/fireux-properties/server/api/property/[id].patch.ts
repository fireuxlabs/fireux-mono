// packages/extensions/fireux-properties/server/api/property/[id].patch.ts
import { defineEventHandler, readBody } from 'h3'
import { requirePropertyWorkspace } from '../../../entities/Property/server/read'
import { updateProperty } from '../../../entities/Property/server/update'

export default defineEventHandler(async (event) => {
  const scope = await requirePropertyWorkspace(event)
  return updateProperty(scope, () => readBody(event))
})
