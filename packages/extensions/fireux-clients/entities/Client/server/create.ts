// packages/extensions/fireux-clients/entities/Client/server/create.ts
import { createWorkspaceEntity } from 'fireux-workspace/server/create'
import { createError, readRawBody, sendNoContent, setResponseStatus, type H3Event } from 'h3'
import { requireClientWorkspace } from './read'
import type { Client } from '../shared/client.model'

export async function createClient(event: H3Event) {
  const scope = await requireClientWorkspace(event)
  if (await readRawBody(event)) {
    throw createError({ statusCode: 400, statusMessage: 'Client creation does not accept fields.' })
  }

  const document: Client = { name: 'My Client', description: '' }
  const id = await createWorkspaceEntity(scope, document)
  if (!id) return sendNoContent(event, 204)

  setResponseStatus(event, 201)
  return { id, ...document }
}
