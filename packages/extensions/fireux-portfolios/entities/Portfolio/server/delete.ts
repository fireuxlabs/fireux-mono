// packages/extensions/fireux-portfolios/entities/Portfolio/server/delete.ts
import { createError, sendNoContent, type H3Event } from 'h3'
import { readPortfolioDetail, requirePortfolioWorkspace } from './read'

export async function deletePortfolio(event: H3Event) {
  if (!isEntityEmulator(event)) throw createError({ statusCode: 403 })
  const scope = await requirePortfolioWorkspace(event)
  await scope.collection.firestore.runTransaction(async transaction => {
    const { reference } = await readPortfolioDetail(scope, transaction)
    transaction.delete(reference)
  })
  return sendNoContent(event)
}
