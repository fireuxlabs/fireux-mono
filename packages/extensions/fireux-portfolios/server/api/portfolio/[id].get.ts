// packages/extensions/fireux-portfolios/server/api/portfolio/[id].get.ts
import { defineEventHandler } from 'h3'
import { readPortfolioDetail } from '../../../entities/Portfolio/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireEntityDocument(event, 'portfolio', 'portfolios', 'read')
  await scope.check()
  const { portfolio } = await readPortfolioDetail(scope.reference)
  return portfolio
})
