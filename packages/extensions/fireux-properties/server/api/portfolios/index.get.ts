import { defineEventHandler, setResponseHeader, getQuery } from 'h3'

import { readPortfolioDirectoryPage } from '../../../entities/Portfolio/server/index/read'

export default defineEventHandler((event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  return readPortfolioDirectoryPage(getQuery(event).cursor)
})
