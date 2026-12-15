// packages/extensions/fireux-projects/server/api/project/workspace/provision.post.ts
import { defineEventHandler } from 'h3'
import { createProject } from '../../../../entities/Project/server/create'

export default defineEventHandler(async (event) => {
  const project = await createProject(event, 'initial')
  return { created: !!project }
})
