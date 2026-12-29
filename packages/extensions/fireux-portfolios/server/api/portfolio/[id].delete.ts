// packages/extensions/fireux-portfolios/server/api/portfolio/[id].delete.ts
import { defineEventHandler, sendNoContent } from 'h3'
import { deletePortfolio } from '../../../entities/Portfolio/server/delete'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'portfolio', 'portfolios', 'delete')
  await scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    await deletePortfolio(scope.reference, transaction)
  })
  return sendNoContent(event)
})
