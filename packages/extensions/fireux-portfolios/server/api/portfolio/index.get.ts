// packages/extensions/fireux-portfolios/server/api/portfolio/index.get.ts
import { defineEventHandler } from 'h3'
import { readPortfolioCollection } from '../../../entities/Portfolio/server/read'

export default defineEventHandler((event) => {
  const { db } = useFirestoreRead(event)
  return readPortfolioCollection(db)
})
