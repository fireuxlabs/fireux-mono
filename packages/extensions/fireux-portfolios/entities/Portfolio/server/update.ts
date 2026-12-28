// packages/extensions/fireux-portfolios/entities/Portfolio/server/update.ts
import { readWorkspaceChanges } from 'fireux-workspace/entity'
import type { WorkspaceEntityScope } from 'fireux-workspace/server/read'
import { createError } from 'h3'
import { readPortfolioDetail } from './read'

export async function updatePortfolio(scope: WorkspaceEntityScope, readInput: () => Promise<unknown>) {
  return scope.collection.firestore.runTransaction(async (transaction) => {
    const { reference, portfolio } = await readPortfolioDetail(scope, transaction)
    const result = readWorkspaceChanges(await readInput())
    if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })
    const { changes } = result
    transaction.update(reference, changes)
    return { ...portfolio, ...changes }
  })
}
