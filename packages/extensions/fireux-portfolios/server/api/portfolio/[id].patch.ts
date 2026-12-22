// packages/extensions/fireux-portfolios/server/api/portfolio/[id].patch.ts
import { defineEventHandler, readBody } from 'h3'
import { requirePortfolioWorkspace } from '../../../entities/Portfolio/server/read'
import { updatePortfolio } from '../../../entities/Portfolio/server/update'

export default defineEventHandler(async (event) => {
  const scope = await requirePortfolioWorkspace(event)
  return updatePortfolio(scope, () => readBody(event))
})
