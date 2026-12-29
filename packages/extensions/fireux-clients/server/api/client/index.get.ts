// packages/extensions/fireux-clients/server/api/client/index.get.ts
import { defineEventHandler } from 'h3'
import { readClientCollection } from '../../../entities/Client/server/read'

export default defineEventHandler(async (event) => {
  const access = await requireEntityAccess(event, 'client', 'list')
  return readClientCollection(useFirestoreServer(event), await access.ids())
})
