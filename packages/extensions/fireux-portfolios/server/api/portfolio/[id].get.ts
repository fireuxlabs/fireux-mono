// packages/extensions/fireux-portfolios/server/api/portfolio/[id].get.ts
import { defineEventHandler } from 'h3'
import { readPortfolioDetail, requirePortfolioWorkspace } from '../../../entities/Portfolio/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requirePortfolioWorkspace(event)
  const { portfolio } = await readPortfolioDetail(scope)
  return portfolio
})
