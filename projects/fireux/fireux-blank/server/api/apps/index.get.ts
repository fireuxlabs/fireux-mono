import { createError, defineEventHandler, getQuery, setResponseHeader } from 'h3'
import { readAppCollection } from 'fireux-core/runtime/app/server/collection/read'
import { getRuntimeFirestore } from '../../utils/firebase-admin'

export default defineEventHandler(event => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const ecosystemId = useRuntimeConfig(event).fireux.ecosystemId.trim()
  if (!ecosystemId) throw createError({ statusCode: 503, statusMessage: 'App Ecosystem is not configured' })
  const db = getRuntimeFirestore(event)
  return readAppCollection(db, ecosystemId, getQuery(event))
})
