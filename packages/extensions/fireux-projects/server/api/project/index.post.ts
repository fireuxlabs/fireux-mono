// packages/extensions/fireux-projects/server/api/project/index.post.ts
import { defineEventHandler, setResponseStatus } from 'h3'
import { createProject } from '../../../entities/Project/server/create'

export default defineEventHandler(async (event) => {
  const project = await createProject(event, 'explicit')
  setResponseStatus(event, 201)
  return project
})
