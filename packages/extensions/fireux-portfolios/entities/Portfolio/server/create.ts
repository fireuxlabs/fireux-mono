// packages/extensions/fireux-portfolios/entities/Portfolio/server/create.ts
import { readWorkspaceChanges } from 'fireux-workspace/entity'
import { createWorkspaceEntity } from 'fireux-workspace/server/create'
import { createError, readBody, readRawBody, sendNoContent, setResponseStatus, type H3Event } from 'h3'
import { requirePortfolioWorkspace } from './read'
import type { Portfolio } from '../shared/portfolio.model'

export async function createPortfolio(event: H3Event) {
  const scope = await requirePortfolioWorkspace(event)
  const raw = await readRawBody(event)
  const document: Portfolio = { name: 'My Portfolio', description: '' }
  if (raw) {
    if (!isEntityEmulator(event)) {
      throw createError({ statusCode: 400, statusMessage: 'Portfolio creation does not accept fields.' })
    }
    const result = readWorkspaceChanges(await readBody(event))
    if ('error' in result || !result.changes.name) throw createError({ statusCode: 400, statusMessage: 'Invalid Portfolio.' })
    Object.assign(document, result.changes)
  }

  const id = isEntityEmulator(event)
    ? await scope.collection.firestore.runTransaction(async transaction => {
      const root = await entityEmulatorRoot(event, scope.uid, transaction)
      const ref = root.collection('portfolios').doc()
      transaction.create(ref, document)
      return ref.id
    })
    : await createWorkspaceEntity(scope, document)
  if (!id) return sendNoContent(event, 204)

  setResponseStatus(event, 201)
  return { id, ...document }
}
