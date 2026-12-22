// packages/extensions/fireux-portfolios/entities/Portfolio/server/create.ts
import type { WorkspaceEntity } from 'fireux-workspace/entity'
import { createWorkspaceEntity } from 'fireux-workspace/server/create'
import { createError, readRawBody, sendNoContent, setResponseStatus, type H3Event } from 'h3'
import { requirePortfolioWorkspace } from './read'

export async function createPortfolio(event: H3Event) {
  const scope = await requirePortfolioWorkspace(event)
  if (await readRawBody(event)) {
    throw createError({ statusCode: 400, statusMessage: 'Portfolio creation does not accept fields.' })
  }

  const document: WorkspaceEntity = { name: 'My Portfolio', description: '' }
  const id = await createWorkspaceEntity(scope, document)
  if (!id) return sendNoContent(event, 204)

  setResponseStatus(event, 201)
  return { id, ...document }
}
