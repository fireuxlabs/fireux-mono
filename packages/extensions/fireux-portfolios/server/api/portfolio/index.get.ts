// packages/extensions/fireux-portfolios/server/api/portfolio/index.get.ts
import { createError, defineEventHandler, getRequestHeaders, setResponseHeaders } from 'h3'
import { readPortfolioCollection } from '../../../entities/Portfolio/server/read'

export default defineEventHandler((event) => {
  const { firebase, public: { fireux } } = useRuntimeConfig(event)
  const { host, origin } = getRequestHeaders(event)
  if (!import.meta.dev || !fireux?.appId ||
    process.env.FIREUX_LOCAL_ENTITY_READS !== `${fireux.appId}/${firebase?.projectId}/${firebase?.databaseId}` ||
    !/^(localhost|127\.0\.0\.1):\d+$/.test(host ?? '') ||
    (origin && origin !== `http://${host}`)) throw createError({ statusCode: 404 })
  setResponseHeaders(event, { 'Cache-Control': 'private, no-store', 'Cross-Origin-Resource-Policy': 'same-origin' })
  return readPortfolioCollection(useFirestoreServer(event))
})
