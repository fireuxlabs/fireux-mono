// packages/extensions/fireux-portfolios/server/api/portfolio/index.get.ts
import { defineEventHandler } from 'h3'
import { readPortfolioCollection } from '../../../entities/Portfolio/server/read'

export default defineEventHandler(async (event) => {
  const access = await requireEntityAccess(event, 'portfolio', 'list')
  return readPortfolioCollection(useFirestoreServer(event), await access.ids())
})
