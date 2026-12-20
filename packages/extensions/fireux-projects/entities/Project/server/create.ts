// packages/extensions/fireux-projects/entities/Project/server/create.ts
import { createWorkspaceEntity } from 'fireux-workspace/server/create'
import { requireWorkspaceEntity } from 'fireux-workspace/server/read'
import { createError, readRawBody, sendNoContent, setResponseStatus, type H3Event } from 'h3'
import { projectWorkspace } from './read'
import type { Project } from './project.model'

function projectFields(raw: string) {
  let input: unknown
  try {
    input = JSON.parse(raw)
  } catch {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Project input' })
  }
  const body = input as { name?: unknown; description?: unknown } | null
  const name = typeof body?.name === 'string' ? body.name.trim() : ''
  const description = typeof body?.description === 'string' ? body.description.trim() : undefined

  if (!name || name.length > 80) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a project name of up to 80 characters.' })
  }
  if ((body?.description !== undefined && description === undefined) || (description?.length ?? 0) > 500) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a description of up to 500 characters.' })
  }

  return { name, description: description ?? '' }
}

export async function createProject(event: H3Event) {
  const scope = await requireWorkspaceEntity(event, projectWorkspace)
  const raw = await readRawBody(event)
  const fields = raw ? projectFields(raw) : { name: 'My Project', description: '' }
  const document: Project = { ...fields, owner_id: scope.uid }
  const id = await createWorkspaceEntity(scope, document, raw ? 'explicit' : 'initial')
  if (!id) return sendNoContent(event, 204)

  setResponseStatus(event, 201)
  return { id, ...fields }
}
