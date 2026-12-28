// packages/extensions/fireux-projects/entities/Project/server/create.ts
import { readWorkspaceChanges } from 'fireux-workspace/entity'
import { createWorkspaceEntity } from 'fireux-workspace/server/create'
import { createError, readRawBody, sendNoContent, setResponseStatus, type H3Event } from 'h3'
import { requireProjectWorkspace } from './read'
import type { Project } from '../shared/project.model'

function projectFields(raw: string) {
  let input: unknown
  try {
    input = JSON.parse(raw)
  } catch {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Project input' })
  }
  const body = input as { name?: unknown; description?: unknown } | null
  const result = readWorkspaceChanges({ name: body?.name, description: body?.description === undefined ? '' : body.description })
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })
  const { name, description } = result.changes
  if (!name || description === undefined) throw createError({ statusCode: 400, statusMessage: 'Invalid Project input' })
  return { name, description }
}

export async function createProject(event: H3Event) {
  const scope = await requireProjectWorkspace(event)
  const raw = await readRawBody(event)
  const document: Project = raw ? projectFields(raw) : { name: 'My Project', description: '' }
  const id = isEntityEmulator(event)
    ? await scope.collection.firestore.runTransaction(async transaction => {
      const root = await entityEmulatorRoot(event, scope.uid, transaction)
      const ref = root.collection('projects').doc()
      transaction.create(ref, document)
      return ref.id
    })
    : await createWorkspaceEntity(scope, document, raw ? 'explicit' : 'initial')
  if (!id) return sendNoContent(event, 204)

  setResponseStatus(event, 201)
  return { id, ...document }
}
