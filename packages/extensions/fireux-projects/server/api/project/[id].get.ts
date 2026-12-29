// packages/extensions/fireux-projects/server/api/project/[id].get.ts
import { defineEventHandler } from 'h3'
import { readProjectDetail } from '../../../entities/Project/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'project', 'projects', 'read')
  await scope.check()
  const { project } = await readProjectDetail(scope.reference)
  return project
})
