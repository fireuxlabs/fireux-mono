// packages/extensions/fireux-projects/server/api/project/[id].patch.ts
import { defineEventHandler, readBody } from 'h3'
import { requireProjectWorkspace } from '../../../entities/Project/server/read'
import { updateProject } from '../../../entities/Project/server/update'

export default defineEventHandler(async (event) => {
  const scope = await requireProjectWorkspace(event)
  return updateProject(scope, () => readBody(event))
})
