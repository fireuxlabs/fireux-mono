// packages/extensions/fireux-projects/server/api/project/index.get.ts
import { defineEventHandler } from 'h3'
import { readProjectCollection } from '../../../entities/Project/server/read'

export default defineEventHandler(async (event) => {
  const access = await requireEntityAccess(event, 'project', 'list')
  return readProjectCollection(useFirestoreServer(event), await access.ids())
})
