// packages/extensions/fireux-portfolios/server/api/portfolio/[id].get.ts
import { createError, defineEventHandler, getRouterParam } from 'h3'
import { readPortfolioDetail } from '../../../entities/Portfolio/server/read'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const { db } = useFirestoreRead(event)
  return readPortfolioDetail(db, id)
})
