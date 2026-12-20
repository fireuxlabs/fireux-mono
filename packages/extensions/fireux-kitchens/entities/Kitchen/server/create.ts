// packages/extensions/fireux-kitchens/entities/Kitchen/server/create.ts
import { createWorkspaceEntity } from 'fireux-workspace/server/create'
import { createError, readRawBody, sendNoContent, setResponseStatus, type H3Event } from 'h3'
import type { Kitchen } from '../shared/kitchen.model'
import { requireKitchenWorkspace } from './read'

export async function createKitchen(event: H3Event) {
  const scope = await requireKitchenWorkspace(event)
  if (await readRawBody(event)) {
    throw createError({ statusCode: 400, statusMessage: 'Kitchen creation does not accept fields.' })
  }

  const document: Kitchen = { name: 'My Kitchen', description: '' }
  const id = await createWorkspaceEntity(scope, document)
  if (!id) return sendNoContent(event, 204)

  setResponseStatus(event, 201)
  return { id, ...document }
}
