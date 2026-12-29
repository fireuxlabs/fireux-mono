// packages/extensions/fireux-clients/server/api/client/[id].get.ts
import { defineEventHandler } from 'h3'
import { readClientDetail } from '../../../entities/Client/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'client', 'clients', 'read')
  await scope.check()
  const { client } = await readClientDetail(scope.reference)
  return client
})
