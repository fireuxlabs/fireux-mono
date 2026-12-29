// packages/extensions/fireux-portfolios/server/api/portfolio/[id].patch.ts
import { defineEventHandler, readBody } from 'h3'
import { updatePortfolio } from '../../../entities/Portfolio/server/update'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'portfolio', 'portfolios', 'edit')
  const input = await readBody(event)
  return scope.reference.firestore.runTransaction(async transaction => {
    await scope.check(transaction)
    return updatePortfolio(scope.reference, transaction, input)
  })
})
