// packages/extensions/fireux-portfolios/server/api/portfolio/[id].get.ts
import { createError, defineEventHandler, getRequestHeaders, getRouterParam, setResponseHeaders } from 'h3'
import { readPortfolioDetail } from '../../../entities/Portfolio/server/read'

export default defineEventHandler((event) => {
  const { firebase, public: { fireux } } = useRuntimeConfig(event)
  const { host, origin } = getRequestHeaders(event)
  if (!import.meta.dev || !fireux?.appId ||
    process.env.FIREUX_LOCAL_ENTITY_READS !== `${fireux.appId}/${firebase?.projectId}/${firebase?.databaseId}` ||
    !/^(localhost|127\.0\.0\.1):\d+$/.test(host ?? '') ||
    (origin && origin !== `http://${host}`)) throw createError({ statusCode: 404 })
  setResponseHeaders(event, { 'Cache-Control': 'private, no-store', 'Cross-Origin-Resource-Policy': 'same-origin' })
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  return readPortfolioDetail(useFirestoreServer(event).collection('portfolios').doc(id))
})
