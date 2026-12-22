// packages/extensions/fireux-projects/server/api/project/[id].get.ts
import { defineEventHandler } from 'h3'
import { readProjectDetail, requireProjectWorkspace } from '../../../entities/Project/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireProjectWorkspace(event)
  const { project } = await readProjectDetail(scope)
  return project
})
