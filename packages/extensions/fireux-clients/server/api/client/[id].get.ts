// packages/extensions/fireux-clients/server/api/client/[id].get.ts
import { defineEventHandler } from 'h3'
import { readClientDetail, requireClientWorkspace } from '../../../entities/Client/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireClientWorkspace(event)
  const { client } = await readClientDetail(scope)
  return client
})
