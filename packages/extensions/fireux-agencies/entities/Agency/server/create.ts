import { createWorkspaceEntity } from 'fireux-workspace/server/create'
import { createError, readRawBody, sendNoContent, setResponseStatus, type H3Event } from 'h3'
import type { Agency } from './agency.model'
import { requireAgencyWorkspace } from './read'

export async function createAgency(event: H3Event) {
  const scope = await requireAgencyWorkspace(event)
  if (await readRawBody(event)) {
    throw createError({ statusCode: 400, statusMessage: 'Agency creation does not accept fields.' })
  }

  const document: Agency = { name: 'My Agency', description: '' }
  const id = await createWorkspaceEntity(scope, document)
  if (!id) return sendNoContent(event, 204)

  setResponseStatus(event, 201)
  return { id, ...document }
}
