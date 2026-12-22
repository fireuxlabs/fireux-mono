// packages/extensions/fireux-clients/server/api/client/[id].patch.ts
import { defineEventHandler, readBody } from 'h3'
import { requireClientWorkspace } from '../../../entities/Client/server/read'
import { updateClient } from '../../../entities/Client/server/update'

export default defineEventHandler(async (event) => {
  const scope = await requireClientWorkspace(event)
  return updateClient(scope, () => readBody(event))
})
